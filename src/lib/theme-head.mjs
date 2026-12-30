// Light or dark. The header's switch saves the choice; this script puts it on <html> in <head>, before the page shows, so no page flashes.
// Anything but light or dark is ignored, and with no choice (or no storage) the device setting applies. astro.config.mjs injects it, so the CSP gets its hash.
export const themeKey = 'qce-theme';
export const themeHead = `try{var t=localStorage.getItem('${themeKey}');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}`;
