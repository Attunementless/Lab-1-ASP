// Register Service Worker then wire up the button to call /api/hello-world
(async function main(){
  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.register('./service-worker.js', { scope: '/' });
      await navigator.serviceWorker.ready;
      console.log('Service Worker registered:', reg);
    } catch (e) {
      console.warn('SW registration failed:', e);
    }
  } else {
    console.warn('Service Worker not supported in this browser.');
  }

  const btn = document.getElementById('btn-call');
  const out = document.getElementById('output');
  btn.addEventListener('click', async () => {
    out.textContent = 'Loading…';
    try {
      const res = await fetch('/api/hello-world', { headers: { 'Accept': 'application/json' } });
      const text = await res.text();
      // Show raw payload so it’s obvious it’s JSON
      out.textContent = text;
    } catch (err) {
      out.textContent = 'Error: ' + err;
    }
  });
})();