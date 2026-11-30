// Tragaki loader – always loads the newest card without changing the HA resource.
// Resource (once): /local/tragaki/loader.js  (JavaScript module)
(async () => {
  let v = Date.now();
  try {
    const r = await fetch(`/local/tragaki/version.json?_=${Date.now()}`, { cache: 'no-store' });
    if (r.ok) v = (await r.json()).v;
  } catch (e) { /* offline: fall back to a fresh load */ }
  await import(`/local/tragaki/tragaki-tablet-card.js?v=${v}`);
})();
