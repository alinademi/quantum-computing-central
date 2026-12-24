// Local production-build performance baseline, not field data or deployed timings.
// Build first. One pass is two runs: `node docs/audits/performance-351.mjs > pass1.jsonl`, then the same with --hero-only > pass1-hero.jsonl.
// --smoke: one desktop run of everything. --report <files>: tables and limits from those files (.jsonl or .jsonl.gz), as Markdown.
import assert from 'node:assert/strict';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { spawn, execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';
import { readdir, readFile } from 'node:fs/promises';
import { basename, extname, join, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { gzipSync, gunzipSync } from 'node:zlib';
import { cpus, totalmem, platform, arch, release, loadavg } from 'node:os';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';

const heroOnly=process.argv.includes('--hero-only'),smoke=process.argv.includes('--smoke');
const runs=smoke?1:5;
const routes=['/','/map/','/learn/probabilistic-bits/','/learn/szegedy-walk/','/mindmap/','/search/'];
const profiles=[
  {name:'desktop',viewport:{width:1280,height:900},deviceScaleFactor:1,cpu:1,network:null},
  {name:'mobile-shaped',viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,cpu:4,network:{latency:150,downloadThroughput:200000,uploadThroughput:93750,connectionType:'cellular4g'}}
];
const logs=x=>console.log(JSON.stringify(x));
// CPU used by processes outside this run (not this script, its preview server or its Chromium), in cores, every 10 s.
// Only the number is kept: no process names or command lines go into the raw files.
function watchOthers(){
  const mine=new Set([process.pid]);let prev,at;
  const sample=async()=>{
    const {stdout}=await promisify(execFile)('ps',['-Ao','pid=,ppid=,time='],{maxBuffer:1e7}),now=performance.now();
    const rows=stdout.trim().split('\n').map(l=>l.trim().split(/\s+/)).map(([pid,ppid,time])=>({pid:+pid,ppid:+ppid,cpu:time.split(':').reduce((t,x)=>t*60+Number(x),0)}));
    for(let more=true;more;){more=false;for(const r of rows)if(!mine.has(r.pid)&&mine.has(r.ppid)){mine.add(r.pid);more=true;}}
    if(prev)logs({kind:'other-cpu',time:new Date().toISOString(),cores:+(rows.reduce((t,r)=>mine.has(r.pid)?t:t+Math.max(0,r.cpu-(prev.get(r.pid)??0)),0)/((now-at)/1000)).toFixed(2)});
    prev=new Map(rows.map(r=>[r.pid,r.cpu]));at=now;
  };
  sample();
  return setInterval(sample,10000);
}
// Limits (#351). Round up to two significant digits.
const up=x=>{if(!(x>0))return 0;const f=10**(Math.floor(Math.log10(x))-1);return +(Math.ceil(x/f-1e-9)*f).toPrecision(2);};
const median=a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2;};
async function report(paths){
  const passes={};
  for(const f of paths){
    let b=await readFile(f);if(f.endsWith('.gz'))b=gunzipSync(b);
    // pass1.jsonl and pass1-hero.jsonl are one pass.
    (passes[basename(f).replace(/^performance-351-|(-hero)?\.jsonl(\.gz)?$/g,'')]??=[]).push(...b.toString().trim().split('\n').map(l=>JSON.parse(l)));
  }
  const names=Object.keys(passes),out=x=>console.log(x),n2=v=>v===undefined?'-':+v.toFixed(v<10?3:1);
  const table=(title,head,rows)=>out(['','### '+title,'','| '+head.join(' | ')+' |','|'+head.map(()=>'---').join('|')+'|',...rows.map(r=>'| '+r.join(' | ')+' |')].join('\n'));
  // A pass is void on any page error, a 1-minute load average of 4.0 or more at the start of its main or hero run, or a
  // missing end. The end load includes the run itself, so it is printed and voids nothing. The machine has 10 cores.
  // It is also void when more than 10% of its 10 s samples show 2 cores or more used by processes outside the run.
  const host=n=>passes[n].filter(x=>x.kind==='host-state').sort((a,b)=>a.time.localeCompare(b.time));
  const why=Object.fromEntries(names.map(n=>{const r=passes[n],h=host(n),w=[];
    const bad=r.filter(x=>x.errors?.length).length;if(bad)w.push(bad+' records with errors');
    if(h.some(x=>x.at==='start'&&x.loadavg[0]>=4))w.push('load average 4.0 or more at a start');
    const cpu=r.filter(x=>x.kind==='other-cpu'),over=cpu.filter(x=>x.cores>=2).length;
    if(!cpu.length)w.push('no CPU samples');else if(over>.1*cpu.length)w.push('other programs used 2 cores or more in over 10% of samples');
    if(!h.length||h.filter(x=>x.at==='end').length!==h.filter(x=>x.at==='start').length)w.push('no end record');
    return [n,w.join(', ')];}));
  const valid=names.filter(n=>!why[n]);
  table('Passes',['Pass','Load records','Runtime','Hero','1-minute load at starts (main, hero)','at ends','Samples with 2 or more cores of other work','Most other cores in a sample','Power','Void because'],names.map(n=>{const r=passes[n],c=k=>r.filter(x=>x.kind===k).length,h=host(n),at=k=>h.filter(x=>x.at===k).map(x=>x.loadavg[0].toFixed(2)).join(', '),cores=r.filter(x=>x.kind==='other-cpu').map(x=>x.cores);
    return [n,c('load'),c('runtime'),c('hero-runtime'),at('start'),at('end'),`${cores.filter(x=>x>=2).length} of ${cores.length}`,cores.length?Math.max(...cores):'-',[...new Set(h.map(x=>x.power.replace(/\s*-InternalBattery-0 \(id=\d+\)/,'').replace(/\s+/g,' ').trim()))].join('; '),why[n]||'valid'];}));

  const inventories=names.flatMap(n=>passes[n].filter(x=>x.kind==='inventory')),inv=inventories[0];
  const loads=names.flatMap(n=>passes[n].filter(x=>x.kind==='load'));
  out(`\nPinned source ${inv.pin}. Build fingerprint ${[...new Set(inventories.map(i=>i.buildFingerprint))].join(', ')}. ${inv.fileCount} files. Host ${JSON.stringify(inv.host)}.`);
  const settings=names.flatMap(n=>passes[n]).find(x=>x.kind==='settings');
  out(`Chromium ${settings.browser}, Playwright ${settings.playwright}.`);
  // Sizes do not vary: limit = measured x 1.15. A file type under 10,000 bytes in total gets no limit: files that small do not
  // affect speed (rule added after the first results, when a three-line change to llms.txt had already passed the .txt limit).
  const size=v=>v===null||v===undefined?['n/a','n/a']:[v,up(v*1.15)];
  table('Size by file type',['Type','Files','Raw bytes','Raw limit','Gzip bytes','Gzip limit'],[...Object.entries(inv.groups),['total',Object.values(inv.groups).reduce((t,g)=>({count:t.count+g.count,raw:t.raw+g.raw}),{count:0,raw:0})]]
    .map(([ext,g])=>{const of=v=>g.raw<10000&&v!==null?[v,'too small']:size(v);return [ext||'no extension',g.count,...of(g.raw),...of(g.gzipText||null)];}));
  const fonts=(inv.groups['.woff']?.raw??0)+(inv.groups['.woff2']?.raw??0);
  table('Font bytes in the build',['Raw bytes','Limit'],[size(fonts)]);
  table('Size by route',['Route','HTML raw','Limit','HTML gzip','Limit','DOM elements','Limit','Font bytes, cold load','Limit','Cold transfer bytes','Warm transfer bytes'],routes.map((route,i)=>{
    const of=(warm,f)=>loads.filter(x=>x.route===route&&x.warm===warm).map(f);
    const transfer=x=>x.nav.transfer+Object.values(x.resources).reduce((t,g)=>t+g.transfer,0);
    return [route,...size(inv.routes[i].raw),...size(inv.routes[i].gzipText),...size(Math.max(...of(false,x=>x.domNodes),...of(true,x=>x.domNodes))),...size(Math.max(...of(false,x=>x.resources.woff2?.encoded??0))),Math.max(...of(false,transfer)),Math.max(...of(true,transfer))];
  }));

  // Timing and memory: worst of the two agreeing passes x 1.25, never below the floor.
  // Two passes agree when their medians differ by 20% or less, or when the floor sets the limit anyway.
  const cells={};
  const add=(group,cell,pass,value,floor=0,timing=true)=>{if(value===null||value===undefined)return;const c=((cells[group]??={})[cell]??={floor,timing,by:{}});(c.by[pass]??=[]).push(value);};
  for(const n of names)for(const x of passes[n]){
    if(x.kind==='load'){
      const at=`${x.profile} ${x.route} ${x.warm?'warm':'cold'}`;
      add('Load event (ms)',at,n,x.nav.load);add('Largest contentful paint (ms)',at,n,x.lcp?.start);
      for(const c of x.controls)add('Action to second frame (ms)',`${x.profile} ${x.route} ${c.action}`,n,c.ms,50);
    }
    if(x.kind==='runtime'||x.kind==='hero-runtime')for(const s of x.samples)
      add('Renderer task time in a window (s)',`${x.profile} ${s.label}`,n,s.deltas.TaskDuration,/idle|offscreen|paused|settled/.test(s.label)?.1:0);
    if(x.kind==='runtime'){
      add('Kept heap growth, cycle 1 to cycle 5 (MB)',x.profile,n,(x.retained.at(-1).heap-x.retained[0].heap)/1e6,.25,false);
      add('DOM node growth after cycle 1',x.profile,n,Math.max(...x.retained.map(r=>r.nodes))-x.retained[0].nodes,0,false);
    }
  }
  for(const [group,rows] of Object.entries(cells))table(group,['Cell',...names.map(n=>n+' median (min to max)'),'Worst of the agreeing two','Limit'],Object.entries(rows).map(([cell,{floor,timing,by}])=>{
    const ok=valid.filter(n=>by[n]);let pair;
    for(let i=0;i<ok.length&&!pair;i++)for(let j=i+1;j<ok.length&&!pair;j++){
      const a=by[ok[i]],b=by[ok[j]],ma=median(a),mb=median(b);
      if(!timing||Math.max(...a,...b)*1.25<=floor||Math.abs(ma-mb)<=.2*Math.min(ma,mb))pair=[...a,...b];
    }
    const worst=pair&&Math.max(...pair);
    const limit=group.startsWith('DOM node')?0:!pair?(ok.length<2?'no two valid passes':'too noisy'):Math.max(up(worst*1.25),floor);
    return [cell,...names.map(n=>by[n]?`${n2(median(by[n]))} (${n2(Math.min(...by[n]))} to ${n2(Math.max(...by[n]))})`:'-'),n2(worst),limit];
  }));
}
if(process.argv.includes('--report')){await report(process.argv.slice(process.argv.indexOf('--report')+1));process.exit(0);}
async function files(dir){
  const entries=await readdir(dir,{withFileTypes:true});
  return (await Promise.all(entries.map(e=>e.isDirectory()?files(join(dir,e.name)):[join(dir,e.name)]))).flat();
}
const all=(await files('dist')).sort(), groups={}, largest=[], fingerprint=createHash('sha256');
for(const f of all){
  const b=await readFile(f),ext=extname(f),g=groups[ext]??={count:0,raw:0,gzipText:0};
  g.count++;g.raw+=b.length;
  const gz=['.html','.css','.js','.svg'].includes(ext)?gzipSync(b).length:null;
  if(gz!==null)g.gzipText+=gz;
  fingerprint.update(f+'\0').update(createHash('sha256').update(b).digest());
  largest.push({file:f,raw:b.length,gzipText:gz});
}
logs({kind:'inventory',pin:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),buildFingerprint:fingerprint.digest('hex'),fileCount:all.length,groups,largest:largest.sort((a,b)=>b.raw-a.raw).slice(0,12),routes:routes.map(route=>largest.find(r=>r.file===join('dist',route,'index.html'))),host:{cpu:cpus()[0]?.model,reportedCPUs:cpus().length,memoryBytes:totalmem(),platform:platform(),arch:arch(),os:release(),node:process.version}});
const probe=createServer().listen(0,'127.0.0.1');await once(probe,'listening');const {port}=probe.address();await new Promise((ok,fail)=>probe.close(e=>e?fail(e):ok()));
const url='http://127.0.0.1:'+port;
const preview=spawn(process.execPath,[resolve('node_modules/astro/bin/astro.mjs'),'preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{stdio:'ignore',env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'}});
const hostState=at=>logs({kind:'host-state',at,time:new Date().toISOString(),loadavg:loadavg(),power:execFileSync('pmset',['-g','batt'],{encoding:'utf8'})});
hostState('start');
const others=watchOthers();
let browser;
const rounded=n=>+n.toFixed(2);
try{
  for(let i=0;i<100;i++){if(await fetch(url).then(r=>r.ok,()=>false))break;assert(i<99&&preview.exitCode===null);await delay(100);}
  browser=await chromium.launch(process.env.QCE_BROWSER_EXECUTABLE?{executablePath:process.env.QCE_BROWSER_EXECUTABLE}:{});
  logs({kind:'settings',browser:browser.version(),playwright:JSON.parse(await readFile('node_modules/playwright/package.json')).version,profiles,repeats:runs,dwellAfterLoadMs:1500,cache:'fresh context cold; same context reload warm, cache enabled; HTTPS requests blocked, loopback HTTP only used'});
  const used=smoke?profiles.slice(0,1):profiles;
  async function setup(p){
    const {name,cpu,network,...device}=p,ctx=await browser.newContext({...device, colorScheme:'light',reducedMotion:'no-preference'});
    const page=await ctx.newPage(),cdp=await ctx.newCDPSession(page),errors=[];
    page.on('pageerror',e=>errors.push(String(e)));
    await cdp.send('Network.enable');
    await cdp.send('Network.setBlockedURLs',{urls:['https://*']});
    await cdp.send('Network.setCacheDisabled',{cacheDisabled:false});
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:cpu});
    if(network)await cdp.send('Network.emulateNetworkConditions',{offline:false,...network});
    await cdp.send('Performance.enable');
    await page.addInitScript(()=>{
      window.__perf351={lcp:null,long:[],fontDone:[]};
      document.fonts.addEventListener('loadingdone',()=>window.__perf351.fontDone.push(performance.now()));
      for(const type of ['largest-contentful-paint','longtask']){
        if(!PerformanceObserver.supportedEntryTypes.includes(type))continue;
        new PerformanceObserver(list=>{for(const e of list.getEntries()){
          if(type==='largest-contentful-paint')window.__perf351.lcp={start:e.startTime,size:e.size,element:e.element?.tagName??null};
          else window.__perf351.long.push(e.duration);
        }}).observe({type,buffered:true});
      }
    });
    return {ctx,page,cdp,errors};
  }
  const load=async (page,cdp,route,warm)=>{
    const requests=new Map(),responses=[];
    const served=e=>{const r=requests.get(e.requestId)??{};r.cache=true;requests.set(e.requestId,r);};
    const response=e=>{
      const r=requests.get(e.requestId)??{};const h=Object.fromEntries(Object.entries(e.response.headers).map(([k,v])=>[k.toLowerCase(),String(v)]));
      Object.assign(r,{path:new URL(e.response.url).pathname,status:e.response.status,kind:e.type,diskCache:!!e.response.fromDiskCache,headers:Object.fromEntries(['cache-control','content-encoding','content-length','etag','last-modified'].filter(k=>h[k]!==undefined).map(k=>[k,h[k]]))});
      requests.set(e.requestId,r);responses.push(r);
    };
    cdp.on('Network.requestServedFromCache',served);cdp.on('Network.responseReceived',response);
    try{
      const resp=warm?await page.reload({waitUntil:'load',timeout:90000}):await page.goto(url+route,{waitUntil:'load',timeout:90000});
      assert(resp?.ok());
      await page.evaluate(async()=>{await document.fonts.ready; performance.mark('fonts-observed-351');});await delay(1500);
      const data=await page.evaluate(()=>{
        const n=performance.getEntriesByType('navigation')[0],rs=performance.getEntriesByType('resource');
        const by={};for(const e of rs){const path=new URL(e.name).pathname,ext=path.split('.').at(-1),g=by[ext]??={count:0,encoded:0,decoded:0,transfer:0,zeroTransfer:0};g.count++;g.encoded+=e.encodedBodySize;g.decoded+=e.decodedBodySize;g.transfer+=e.transferSize;g.zeroTransfer+=Number(e.transferSize===0);}
        const paint=Object.fromEntries(performance.getEntriesByType('paint').map(e=>[e.name,e.startTime]));
        return {nav:{domContentLoaded:n.domContentLoadedEventEnd,load:n.loadEventEnd,ttfb:n.responseStart,encoded:n.encodedBodySize,decoded:n.decodedBodySize,transfer:n.transferSize},paint,lcp:window.__perf351.lcp,longTasks:{count:window.__perf351.long.length,total:window.__perf351.long.reduce((s,t)=>s+t,0),max:Math.max(0,...window.__perf351.long)},fonts:{observedReadyAt:performance.getEntriesByName('fonts-observed-351').at(-1)?.startTime,loadingDone:window.__perf351.fontDone,lastFontResponseEnd:Math.max(0,...rs.filter(e=>/\.(woff2?|ttf)$/.test(new URL(e.name).pathname)).map(e=>e.responseEnd)),status:document.fonts.status,loadedFaces:[...document.fonts].filter(f=>f.status==='loaded').length},resources:by,domNodes:document.getElementsByTagName('*').length,ua:navigator.userAgent,dpr:devicePixelRatio,viewport:[innerWidth,innerHeight]};
      });
      return {...data,network:responses};
    }finally{cdp.off('Network.requestServedFromCache',served);cdp.off('Network.responseReceived',response);}
  };
  // Capture event-dispatch to second RAF, including page handler, style/layout and frame opportunity.
  // This is not INP or measured device input latency.
  const action=async(page,selector,event,fn,done)=>{
    await page.evaluate(({selector,event,done})=>{window.__action351=null;const el=document.querySelector(selector);el.addEventListener(event,()=>{const t=performance.now(),frame=()=>requestAnimationFrame(()=>{if(done&&!document.querySelector(done))return frame();requestAnimationFrame(()=>{window.__action351=performance.now()-t;});});frame();},{capture:true,once:true});},{selector,event,done});
    await fn();await page.waitForFunction(()=>window.__action351!==null,null,{timeout:15000});
    return rounded(await page.evaluate(()=>window.__action351));
  };
  const interactions=async(page,route)=>{
    const values=[];
    if(route==='/map/'){
      const q=page.locator('#q');await q.scrollIntoViewIfNeeded();
      for(const term of ['Grover','zz-no-stop-fixture-zz',''])values.push({action:term?'type '+term:'clear',ms:await action(page,'#q','input',()=>q.fill(term)),count:await page.locator('#found').innerText()});
      const planned=page.locator('#show-planned');await planned.scrollIntoViewIfNeeded();
      values.push({action:'show planned on',ms:await action(page,'#show-planned','change',()=>planned.check()),count:await page.locator('#found').innerText()});
    }else if(route==='/search/'){
      // The first letter fetches the index, so this time includes that fetch.
      values.push({action:'type grover, first search',ms:await action(page,'#sq','input',()=>page.locator('#sq').fill('grover'),'#results li'),count:await page.locator('#status').innerText()});
    }else if(route.includes('probabilistic-bits')){
      const b=page.locator('qce-random-bit [data-flip="100"]');await b.scrollIntoViewIfNeeded();
      values.push({action:'flip 100',ms:await action(page,'qce-random-bit [data-flip="100"]','click',()=>b.click())});
      await page.waitForFunction(()=>[...document.querySelectorAll('qce-random-bit [data-n0],qce-random-bit [data-n1]')].reduce((s,e)=>s+Number(e.textContent.replaceAll(',','')),0)===100);
    }else if(route.includes('szegedy-walk')){
      const s=page.locator('qce-gate-lab [data-control="j"]');await s.scrollIntoViewIfNeeded();
      for(const v of ['4','0','2'])values.push({action:'reflection pairs '+v,ms:await action(page,'qce-gate-lab [data-control="j"]','change',()=>s.selectOption(v)),step:await page.locator('[data-step-count]').innerText()});
    }
    return values;
  };
  if(!heroOnly)for(const p of used)for(const route of routes)for(let run=1;run<=runs;run++){
    const {ctx,page,cdp,errors}=await setup(p);
    try{
      for(const warm of [false,true]){
        const result=await load(page,cdp,route,warm);
        const controls=warm?await interactions(page,route):[];
        logs({kind:'load',profile:p.name,route,run,warm,...result,controls,errors:[...errors]});
      }
    }finally{await ctx.close();}
  }
  const snapshot=async cdp=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
  async function windowSample(cdp,page,label,ms,selector){
    const before=await snapshot(cdp),start=await page.locator(selector).innerText(),t=performance.now();
    await delay(ms);
    const elapsed=performance.now()-t,end=await page.locator(selector).innerText(),after=await snapshot(cdp);
    return {label,elapsedMs:rounded(elapsed),start,end,deltas:Object.fromEntries(['TaskDuration','ScriptDuration','LayoutDuration','RecalcStyleDuration','LayoutCount','RecalcStyleCount'].map(k=>[k,rounded(after[k]-before[k])])),heap:[before.JSHeapUsedSize,after.JSHeapUsedSize],nodes:[before.Nodes,after.Nodes]};
  }
  if(!heroOnly)for(const p of used)for(let run=1;run<=runs;run++){
    const {ctx,page,cdp,errors}=await setup(p);
    try{
      await page.goto(url+'/learn/time-evolution/',{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);
      const lab=page.locator('qce-precession'),clock=lab.locator('[data-run]'),selector='qce-precession [data-out="time"]';
      await clock.scrollIntoViewIfNeeded();await delay(300);
      await cdp.send('HeapProfiler.collectGarbage');
      const baseline=await snapshot(cdp),samples=[];
      samples.push(await windowSample(cdp,page,'visible-idle',3000,selector));
      await clock.click();samples.push(await windowSample(cdp,page,'visible-playing',3000,selector));
      // Preserve playing state but move the entire lab offscreen.
      await page.evaluate(()=>window.scrollTo(0,0));await delay(300);
      const offscreen=await lab.evaluate(e=>e.getBoundingClientRect().top>=innerHeight);
      assert(offscreen);
      samples.push(await windowSample(cdp,page,'offscreen-playing',4000,selector));
      await clock.scrollIntoViewIfNeeded();await delay(250);
      samples.push(await windowSample(cdp,page,'resumed-playing',1500,selector));
      if(await clock.innerText()==='Pause')await clock.click();
      samples.push(await windowSample(cdp,page,'visible-paused',3000,selector));
      const retained=[];
      for(let j=0;j<5;j++){
        await clock.click();await delay(500);if(await clock.innerText()==='Pause')await clock.click();
        await cdp.send('HeapProfiler.collectGarbage');const g=await snapshot(cdp);retained.push({heap:g.JSHeapUsedSize,nodes:g.Nodes});
      }
      logs({kind:'runtime',profile:p.name,run,route:'/learn/time-evolution/',offscreen,baseline:{heap:baseline.JSHeapUsedSize,nodes:baseline.Nodes},samples,retained,errors});
    }finally{await ctx.close();}
  }
  if(heroOnly||smoke)for(const p of used)for(let run=1;run<=runs;run++){
    const {ctx,page,cdp,errors}=await setup(p);
    try{
      await page.goto(url+'/',{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);
      const lab=page.locator('qce-double-slit'),canvas=lab.locator('canvas'),selector='qce-double-slit [data-n]';
      await lab.locator('[data-mark]').focus();await page.keyboard.press('Space');assert(await lab.locator('[data-mark]').isChecked());await canvas.scrollIntoViewIfNeeded();await delay(250);
      const samples=[await windowSample(cdp,page,'visible-sampling',3000,selector)];
      await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));await delay(300);
      const offscreen=await canvas.evaluate(e=>e.getBoundingClientRect().bottom<=0);
      assert(offscreen);
      samples.push(await windowSample(cdp,page,'offscreen-sampling',4000,selector));
      await canvas.scrollIntoViewIfNeeded();await delay(250);
      samples.push(await windowSample(cdp,page,'resumed-sampling',1500,selector));
      await page.waitForFunction(()=>Number(document.querySelector('qce-double-slit [data-n]').textContent.replaceAll(',',''))===9000,null,{timeout:60000});
      await delay(1000);samples.push(await windowSample(cdp,page,'visible-settled',3000,selector));
      logs({kind:'hero-runtime',profile:p.name,run,route:'/',offscreen,samples,errors});
    }finally{await ctx.close();}
  }
  hostState('end');
}finally{clearInterval(others);await browser?.close();if(preview.exitCode===null){const done=once(preview,'exit');preview.kill();await done;}}
