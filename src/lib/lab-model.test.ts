import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';
import {firstLabId,labId,validLabModels} from './lab-model.ts';

test('every MDX Lab declares an allowed model',()=>{
  const files=readdirSync('src',{recursive:true,encoding:'utf8'}).filter(f=>f.endsWith('.mdx'));
  let labs=0;
  for(const f of files){
    const source=readFileSync('src/'+f,'utf8');
    for(const [tag] of source.matchAll(/<Lab\b[^>]*>/g)){
      const model=tag.match(/\bmodel=(?:"([^"]+)"|\{(\[[^\]]*\])\})/);
      assert.ok(model,f+': missing model on '+tag);
      assert.ok(validLabModels(model[1]??JSON.parse(model[2])),f+': invalid lab model');
      if(tag.includes('Real data')) assert.match(tag,/\bsource="https:\/\//,f+': real data needs its source');
      labs++;
    }
  }
  assert.ok(labs>0);
});
test('missing, empty, undefined, unknown and repeated models are rejected',()=>{
  for(const m of [undefined,'',[],['Exact simulation','Exact simulation'],'Quantum']) assert.equal(validLabModels(m),false);
  assert.ok(validLabModels(['Exact simulation','Sampled from ideal model']));
});

test('Given a sparse Lab model array, When validating, Then no absent or inherited badge is accepted',()=>{
  for(const models of [Array(1),['Exact simulation', ,],['Exact simulation', undefined]])assert.equal(validLabModels(models),false);
  const inherited=Array(1);Object.setPrototypeOf(inherited,Object.assign(Object.create(Array.prototype),{0:'Exact simulation'}));
  assert.equal(validLabModels(inherited),false);
  assert.equal(validLabModels(['Exact simulation','Ideal probabilities']),true);
});

test('Given lesson source, then the first lab gives the id of the "Try it" link',()=>{
  assert.equal(labId('Make AND undoable'),'lab-make-and-undoable');
  assert.equal(firstLabId('text\n<Lab title="Sample detections, then mark the slit" model="Exact simulation">\n</Lab>\n<Lab title="Second">'),'lab-sample-detections-then-mark-the-slit');
  assert.equal(firstLabId('A lesson with no lab. <Depth level="kid">'),undefined);
});
test('every lesson with a Lab has a first lab id',()=>{
  for(const f of readdirSync('src/content/stops')){
    const source=readFileSync('src/content/stops/'+f,'utf8');
    assert.equal(!!firstLabId(source),/<Lab\b/.test(source),f);
  }
});

// The site search reads quoted strings in braces (search.ts), not goal="...": write goal and start as {'...'}.
test('a lab goal is written where the site search reads it',()=>{
  for(const f of readdirSync('src/content/stops')) assert.doesNotMatch(readFileSync('src/content/stops/'+f,'utf8'),/<Lab\b[^>]*?\s(?:goal|start)="/,f);
});
