/* Light copy protection: deters casual copying, saving and scraping.
   Inputs, editable areas, the email address and links stay usable. */
(() => {
  const allowPrint = document.currentScript && document.currentScript.hasAttribute('data-allow-print');
  const OK = 'input,textarea,select,[contenteditable="true"],a[href],.allow-copy';
  const okTarget = t => t && t.closest && t.closest(OK);
  const st = document.createElement('style');
  st.textContent =
    'body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}' +
    'input,textarea,select,[contenteditable="true"],a[href],.allow-copy{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}' +
    'img,canvas,video{-webkit-user-drag:none;user-drag:none;-webkit-touch-callout:none}' +
    (allowPrint ? '' : '@media print{body *{display:none!important}body::after{content:"Printing is disabled. Download a resume from visist-t.github.io instead.";display:block;padding:40px;font:16px system-ui}}');
  document.head.appendChild(st);
  document.addEventListener('contextmenu', e => { if (!okTarget(e.target)) e.preventDefault(); });
  document.addEventListener('dragstart', e => { if (e.target.closest && e.target.closest('img,canvas,video,picture')) e.preventDefault(); });
  document.addEventListener('copy', e => { if (!okTarget(document.activeElement) && !okTarget(e.target) && !(window.getSelection() && okTarget(window.getSelection().anchorNode && window.getSelection().anchorNode.parentElement))) e.preventDefault(); });
  document.addEventListener('keydown', e => {
    if (!(e.ctrlKey || e.metaKey)) return;
    const k = e.key.toLowerCase();
    if (k === 's' || k === 'u' || (k === 'p' && !allowPrint)) e.preventDefault();
  });
})();
