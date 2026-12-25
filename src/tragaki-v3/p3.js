
DEV.garage = [[E.garage], 'Garage door', 'garage', 'outside', 'garage'];
(ROOM_DEV.outside = ROOM_DEV.outside || []).push('garage');
const HOME_NAME = { kitchen: 'Kitchen', living: 'Living room' };

class TragakiV3Card extends HTMLElement {
  setConfig(config) {
    this._config = Object.assign({ accent: '#AF634B', accent_text: '#F0B49E' }, config || {});
    let qp = null; try { qp = new URLSearchParams(location.search).get('page'); } catch (e) { /* ok */ }
    if (qp && !(TABS.some((t) => t[0] === qp) || ROOMS.some((r) => r[0] === qp))) qp = null;
    this._ui = this._ui || { view: this._config.page === 'screensaver' ? 'home' : (qp || this._config.page || 'home'), last: 'kitchen', cam: null, flt: 'all', lsel: 'kitchen', lpop: null };
    this._pend = this._pend || {};
    this._code = '';
    if (!this.shadowRoot) {
      this.attachShadow({ mode: 'open' });
      const r = this.shadowRoot;
      r.addEventListener('click', (e) => this._click(e));
      r.addEventListener('pointerdown', (e) => this._sDown(e));
      r.addEventListener('pointermove', (e) => this._sMove(e));
      r.addEventListener('pointerup', (e) => this._sUp(e));
      r.addEventListener('pointercancel', () => { this._drag = null; clearTimeout(this._holdT); });
      r.addEventListener('contextmenu', (e) => e.preventDefault());
      if (!document.getElementById('tragaki-poppins')) {
        const l = document.createElement('link');
        l.id = 'tragaki-poppins'; l.rel = 'stylesheet';
        l.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500&display=swap';
        document.head.appendChild(l);
      }
      window.addEventListener('resize', () => this._fit());
    }
  }

  getCardSize() { return 12; }

  connectedCallback() {
    this._tick = setInterval(() => { this._sig = null; this._render(); }, this._config.page === 'screensaver' ? 5000 : 20000);
    this._camT = setInterval(() => this._camRefresh(), 3000);
    this._logT = setInterval(() => { if (this._ui.view === 'system') this._loadLog(); if (['power', 'home'].includes(this._ui.view)) this._loadPower(); }, 120000);
    this._camSeen = Date.now();
  }

  disconnectedCallback() {
    clearInterval(this._tick); clearInterval(this._camT); clearInterval(this._logT);
    (this._fcSub || []).forEach((p) => Promise.resolve(p).then((u) => u && u()).catch(() => {}));
    this._fcSub = null;
  }

  _subForecast() {
    this._fc = this._fc || {};
    this._fcSub = ['daily', 'hourly'].map((t) => this._hass.connection.subscribeMessage((m) => { this._fc[t] = m.forecast || []; this._sig = null; this._render(); },
      { type: 'weather/subscribe_forecast', forecast_type: t, entity_id: E.weather }).catch((e) => { console.warn('tragaki-v3 forecast', t, e); }));
  }

  set hass(h) {
    this._hass = h;
    if (!this._fcSub && h.connection) this._subForecast();
    if (this._drag) return;
    this._render();
  }

  // ---------- helpers ----------
  _s(id) { return this._hass?.states[id]; }
  _st(id) { return this._s(id)?.state; }
  _at(id, a) { return this._s(id)?.attributes?.[a]; }
  _num(id, d = 1) { const v = parseFloat(this._st(id)); return isNaN(v) ? '–' : (Math.round(v * 10 ** d) / 10 ** d).toString(); }
  _isOn(id) { return this._st(id) === 'on'; }
  _on(k) { return DEV[k][0].some((id) => this._st(id) === 'on'); }
  _dimmable(k) { const id = DEV[k][0][0]; if (!id.startsWith('light.')) return false; const m = this._at(id, 'supported_color_modes') || []; return m.some((x) => x !== 'onoff'); }
  _pct(k) { const b = this._at(DEV[k][0][0], 'brightness'); return b ? Math.max(1, Math.round(b / 2.55)) : 0; }
  _roomLit(r) { return (ROOM_DEV[r] || []).some((k) => DEV[k][2] === 'light' && this._on(k)); }
  _roomLights(r) { return (ROOM_DEV[r] || []).filter((k) => DEV[k][2] === 'light'); }
  _call(d, s, data) { this._hass.callService(d, s, data); }
  _ago(iso) { const t = new Date(iso); return isNaN(t) ? '–' : hhmm(t); }
  _lightsOn() { return LIGHT_KEYS.filter((k) => this._on(k)).length; }
  _movie() { return this._isOn(E.movieFlag); }
  _pos(id) { const p = this._at(id, 'current_position'); return p == null ? (this._st(id) === 'open' ? 100 : 0) : p; }
  _coverText(id) { const s = this._st(id); if (s === 'opening') return 'Opening…'; if (s === 'closing') return 'Closing…'; const p = this._pos(id); return p === 0 ? 'Closed' : p === 100 ? 'Open' : `${p}% open`; }
  _open() { return SENSORS.filter(([id, , k]) => k !== 'motion' && this._isOn(id)); }
  _lightState(k) { if (!this._on(k)) return 'Off'; return this._dimmable(k) ? `On · ${this._pct(k)}%` : 'On'; }
  _printing() { return ['running', 'prepare', 'pause'].includes(this._st(E.printStatus)); }
  _printText() {
    const s = this._st(E.printStatus);
    if (!this._isOn(E.printPlug)) return 'Power off';
    if (this._printing()) { const h = parseFloat(this._st(E.printRemain)); const m = isNaN(h) ? null : Math.round(h * 60); return `${this._num(E.printProgress, 0)}%${m != null ? ' · ' + (m >= 60 ? Math.floor(m / 60) + 'h ' + pad(m % 60) : m + ' min') + ' left' : ''}`; }
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : '–';
  }

  _fit() {
    const sc = this.shadowRoot?.querySelector('.screen');
    if (!sc) return;
    const k = Math.min(window.innerWidth / 1280, window.innerHeight / 800);
    sc.style.transform = `scale(${k})`;
    sc.style.left = `${(window.innerWidth - 1280 * k) / 2}px`;
    sc.style.top = `${(window.innerHeight - 800 * k) / 2}px`;
  }

  // ---------- render ----------
  _signature() {
    const ids = new Set([...Object.values(DEV).flatMap((d) => d[0]), ...Object.values(E), ...CAMS.flatMap((c) => [c[2], c[3]]).filter(Boolean), ...BATTERIES.map((b) => b[0])]);
    let s = (this._pw ? this._pw.t : 0) + '|' + JSON.stringify(this._fc || {}).length + JSON.stringify(this._ui) + new Date().getMinutes() + JSON.stringify(this._pend) + (this._log ? this._log.length : 0) + '|' + this._code.length + (this._msg || '');
    ids.forEach((id) => { const x = this._s(id); if (x) s += id + x.state + (x.attributes.brightness || '') + (x.attributes.color_temp_kelvin || '') + String(x.attributes.hs_color || '') + (x.attributes.current_position ?? '') + (x.attributes.temperature ?? '') + (x.attributes.current_temperature ?? '') + (x.attributes.last_triggered || ''); });
    return s;
  }

  _render() {
    if (!this._hass || !this.shadowRoot) return;
    if (this._config.page === 'screensaver') { this._ssRender(); return; }
    const sig = this._signature();
    if (sig === this._sig) return;
    this._sig = sig;
    const v = this._ui.view;
    const room = PAGES.includes(v) ? v : null;
    let body;
    if (room) body = this._roomBar(room) + this._room(room);
    else if (v === 'rooms') body = this._roomBar(null) + this._mosaic();
    else if (v === 'lights') body = this._lights();
    else if (v === 'cameras') body = this._cameras();
    else if (v === 'climate') body = this._climate();
    else if (v === 'weather') body = this._weather();
    else if (v === 'alarm') body = this._alarm();
    else if (v === 'system') body = this._system();
    else if (v === 'power') body = this._power();
    else body = this._home();
    if (!this.shadowRoot.querySelector('.screen')) {
      this.shadowRoot.innerHTML = `<style>${CSS}</style><div class="wrap"><div class="screen"></div></div>`;
    }
    const sc = this.shadowRoot.querySelector('.screen');
    const light = this._config.theme !== 'dark';
    if (sc._th !== light) {
      sc._th = light; sc.classList.toggle('light', light); sc.classList.toggle('dbg', light && this._config.dark_background !== false); sc.classList.toggle('blur', light && this._config.blur === true);
      sc.style.setProperty('--bgimg', `url("${this._config.background || '/local/tragaki/bg-terracotta.jpg?v=1'}")`);
    }
    sc.style.setProperty('--a', this._config.accent); sc.style.setProperty('--a2', light ? (this._config.accent_text_light || '#9A4426') : this._config.accent_text);
    morph(sc, this._header(room) + body + (this._ui.lpop && DEV[this._ui.lpop] ? this._lightPop(this._ui.lpop) : ''));
    this._fit();
    if (v === 'cameras') this._camRefresh(true);
  }

  _header(room) {
    const now = new Date();
    const date = now.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    const wt = this._at(E.weather, 'temperature');
    const wx = `${wt != null ? Math.round(wt) + '° · ' : ''}${WX[this._st(E.weather)] || ''}`;
    const cur = room || this._ui.view === 'rooms' ? 'rooms' : this._ui.view;
    const al = this._st(E.alarm);
    const tabs = TABS.map(([k, n]) => {
      if (k === 'home' || k === 'power') return `<button class="tab ${cur === k ? 'on' : ''}" style="width:56px;padding:0;display:grid;place-items:center" data-tap="nav|${k}" aria-label="${k === 'home' ? 'Home' : 'Power'}" ${cur === k ? 'aria-current="page"' : ''}>${svg(k === 'home' ? 'house' : 'bolt', 26, 'var(--tx)')}</button>`;
      const warn = k === 'alarm' && ['armed_away', 'armed_home', 'triggered', 'pending', 'arming'].includes(al);
      return `<button class="tab ${cur === k ? 'on' : ''} ${k === 'alarm' ? 'alm' : ''}" data-tap="nav|${k}" ${cur === k ? 'aria-current="page"' : ''}>${warn ? '<span class="dot red" style="margin-right:8px;width:10px;height:10px"></span>' : ''}${n}</button>`;
    }).join('');
    return `<header class="hdr"><div class="clock">${hhmm(now)}</div><div class="sub"><span>${esc(date)}</span><span>${esc(wx)}</span></div>
      <nav class="tabs" aria-label="Sections">${tabs}</nav><div class="inside">Inside<br><b style="font-weight:500;color:var(--tx);font-size:22px">${this._num(E.temp)}°</b></div></header>`;
  }

  // ================= HOME =================
  _home() {
    if ((!this._pw || Date.now() - this._pw.t > 300000) && !this._pwBusy) this._loadPower();
    const n = this._lightsOn();
    const h = new Date().getHours();
    const greet = h < 5 ? 'Good night' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
    const open = this._open();
    const al = this._st(E.alarm); const armed = ['armed_away', 'armed_home'].includes(al); const trig = ['triggered', 'pending'].includes(al);
    const sys = this._isOn(E.heatingSys); const burner = this._isOn(E.burner); const hw = this._isOn(E.hotWater);
    const target = this._at(E.climate, 'temperature');
    const W = parseFloat(this._st(E.totalW));
    const light = (k) => {
      const on = this._on(k); const name = HOME_NAME[k] || DEV[k][1];
      return `<button class="dt ${on ? 'on' : ''}" data-tap="light|${k}" data-hold="${k}" role="switch" aria-checked="${on}" aria-label="${esc(name)}, ${this._lightState(k)}. Hold for more">
        <span style="display:flex;width:100%;justify-content:space-between;align-items:center">${svg(DEV[k][4], 30, on ? 'var(--a2)' : 'var(--ic)')}<span class="swt ${on ? 'on' : ''}" aria-hidden="true"><span></span></span></span>
        <span class="dn">${esc(name)}</span><span class="ds">${this._lightState(k)}</span></button>`;
    };
    const cover = (k, name) => {
      const id = DEV[k][0][0]; const p = this._pos(id);
      return `<div class="dt ${p > 0 ? 'on' : ''}" style="grid-column:span 2;justify-content:space-between;gap:10px">
        <span style="display:flex;width:100%;align-items:center;gap:12px">${svg(DEV[k][4], 30, p > 0 ? 'var(--a2)' : 'var(--ic)')}<span style="flex:1;min-width:0;font-size:22px;color:var(--tx)">${name}</span><span class="pill ${p > 0 ? 'on' : ''}">${this._coverText(id)}</span></span>
        <div class="ud3" style="width:100%"><button data-tap="cover|${k}|close_cover" aria-label="Close ${name}">Close</button><button data-tap="cover|${k}|stop_cover" aria-label="Stop ${name}"><span style="width:14px;height:14px;border-radius:3px;background:currentColor"></span></button><button data-tap="cover|${k}|open_cover" aria-label="Open ${name}">Open</button></div></div>`;
    };
    const gLast = this._at(E.garage, 'last_triggered'); const gRun = this._isOn(E.garage);
    const plug = this._isOn(E.printPlug); const printing = this._printing();
    return `<main style="flex:1;min-height:0;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-template-rows:repeat(4,minmax(0,1fr));gap:12px">
      <section class="card" style="grid-column:1/4;display:flex;flex-direction:column;justify-content:space-between;padding:18px 22px" aria-label="Right now">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px"><div><div style="font-size:28px;color:var(--tx);line-height:1.15">${greet}, <span style="color:var(--a2)">Chris</span></div>
          <div style="font-size:19px;margin-top:4px" class="muted">${n ? n + (n === 1 ? ' light on' : ' lights on') : 'All lights off'} · ${isNaN(W) ? '–' : Math.round(W) + ' W'} now</div></div>
          ${open.length ? `<span class="pill red" style="font-size:17px">${esc(open[0][1])}${open[0][2] === 'window' ? ' window' : ''} open${open.length > 1 ? ' +' + (open.length - 1) : ''}</span>` : '<span class="pill" style="font-size:17px"><span class="dot ok" style="width:9px;height:9px;margin-right:6px"></span>All closed</span>'}</div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px">
          <button class="btn ${n ? 'sel' : ''}" style="height:58px" data-tap="${n ? 'alloff' : 'allon'}">${svg(n ? 'power' : 'bulb', 26)}${n ? 'All off' : 'All on'}</button>
          <button class="btn" style="height:58px" data-tap="bedtime">${svg('moon', 26)}Bedtime</button>
          <button class="btn ${this._movie() ? 'sel' : ''}" style="height:58px" data-tap="movie" aria-pressed="${this._movie()}">${svg('movie', 26)}${this._movie() ? 'Movie on' : 'Movie'}</button></div></section>
      <button class="dt ${trig ? 'on' : armed ? 'on' : ''}" data-tap="nav|alarm" aria-label="Alarm ${ALARM[al] || al}. Open alarm" style="${trig ? 'border-color:#E5484D;background:var(--badbg)' : ''}">
        <span style="display:flex;width:100%;justify-content:space-between;align-items:center">${svg(armed ? 'lock' : 'shieldok', 34, trig ? 'var(--badtx)' : armed ? 'var(--a2)' : 'var(--ok)')}<span class="dot ${trig ? 'red' : armed ? 'on' : 'ok'}"></span></span>
        <span class="dn" style="font-size:24px">Alarm</span><span class="ds">${esc(ALARM[al] || al || '–')}</span></button>
      <button class="dt ${sys ? 'on' : ''}" data-tap="nav|climate" aria-label="Heating. Open climate">
        <span style="display:flex;width:100%;justify-content:space-between;align-items:center">${svg('flame', 34, burner ? 'var(--hot)' : sys ? 'var(--a2)' : 'var(--ic)')}<span style="font-size:30px;font-weight:300;color:var(--tx)">${this._num(E.temp)}°</span></span>
        <span class="dn" style="font-size:24px">Heating</span><span class="ds">${!sys ? 'Off' : burner && !hw ? 'Burner on' : 'To ' + (target ?? '–') + '°'}</span></button>
      <button class="dt ${hw ? 'on' : ''}" data-tap="tgl|${E.hotWater}" role="switch" aria-checked="${hw}" aria-label="Hot water ${hw ? 'on' : 'off'}">
        <span style="display:flex;width:100%;justify-content:space-between;align-items:center">${svg('drop', 34, hw ? 'var(--a2)' : 'var(--ic)')}<span class="swt ${hw ? 'on' : ''}" aria-hidden="true"><span></span></span></span>
        <span class="dn" style="font-size:24px">Hot water</span><span class="ds">${hw ? 'Heating water' : 'Off'}</span></button>
      ${this._config.home_lights === 'tiles' ? ['kitchen', 'cabinet', 'living', 'bedroom', 'bath', 'hall', 'pc', 'tv', 'closet', 'entrance', 'outdoor'].map(light).join('') : this._homeRooms()}
      ${cover('curtain', 'Curtain')}${cover('shutters', 'Bedroom shutters')}
      <div class="dt ${gRun ? 'on' : ''}" style="justify-content:space-between">
        <span style="display:flex;width:100%;align-items:center;gap:10px">${svg('garage', 30, gRun ? 'var(--a2)' : 'var(--ic)')}<span style="min-width:0"><span style="display:block;font-size:21px;color:var(--tx)">Garage</span><span style="display:block;font-size:16px" class="dim">Last ${this._ago(gLast)}</span></span></span>
        <button class="btn ${gRun ? 'sel' : ''}" style="height:56px;width:100%;font-size:20px" data-tap="garage">Press</button></div>
      <div class="dt ${printing ? 'on' : ''}" style="justify-content:space-between">
        <span style="display:flex;width:100%;align-items:center;gap:10px">${svg('printer', 30, printing ? 'var(--a2)' : 'var(--ic)')}<span style="min-width:0"><span style="display:block;font-size:21px;color:var(--tx)">Printer</span><span style="display:block;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" class="dim">${esc(this._printText())}</span></span></span>
        ${printing ? `<div class="bar" style="width:100%"><i style="width:${this._num(E.printProgress, 0)}%"></i></div>` : ''}
        <button class="btn ${plug ? 'sel' : ''}" style="height:56px;width:100%;font-size:18px" data-holdact="tgl|${E.printPlug}" aria-label="Printer power ${plug ? 'on' : 'off'}. Hold to switch">${svg('power', 22)}${plug ? 'On' : 'Off'} · hold</button></div>
    </main>`;
  }

  // ================= ROOMS =================
  // Home: one card per room with its lights inside
  _homeRooms() {
    const NM = { bedroom: 'Fan light' };
    // 12-column inner grid: Kitchen (4 lights) 7 + Living room (3) 5 / Bedroom, Bath & hall, Outside 4 each
    const G = [['kitchen', 'Kitchen', ['kitchen', 'cabinet', 'rack', 'pc'], 7], ['living', 'Living room', ['living', 'desk', 'tv'], 5],
      ['bed', 'Bedroom', ['bedroom', 'closet'], 4], ['bath', 'Bath & hall', ['bath', 'hall'], 4], ['outside', 'Outside', ['entrance', 'outdoor'], 4]];
    return `<div style="grid-column:1/-1;grid-row:span 2;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:12px;min-height:0">` + G.map(([r, title, keys, span]) => {
      const n = keys.filter((k) => this._on(k)).length;
      const chips = keys.map((k) => {
        const on = this._on(k); const nm = NM[k] || DEV[k][1];
        return `<button class="lb ${on ? 'on' : ''}" data-tap="light|${k}" data-hold="${k}" role="switch" aria-checked="${on}" aria-label="${esc(title)} ${esc(nm)}, ${this._lightState(k)}. Hold for more">
          <span class="li">${svg(DEV[k][4], 28, on ? '#fff' : 'var(--ic)')}</span><span style="min-width:0"><span class="ln">${esc(nm)}</span><span class="ls">${this._lightState(k)}</span></span></button>`;
      }).join('');
      return `<section class="dt rg ${n ? 'on' : ''}" style="grid-column:span ${span}" aria-label="${esc(title)}">
        <div style="display:flex;width:100%;align-items:center;gap:12px"><span style="font-size:23px;color:var(--tx);white-space:nowrap">${esc(title)}</span>
          <span style="font-size:17px;white-space:nowrap;${n ? 'color:var(--a2);font-weight:500' : ''}" class="${n ? '' : 'muted'}">${n ? n + ' of ' + keys.length + ' on' : 'All off'}</span>
          <button class="swt ${n ? 'on' : ''}" style="margin-left:auto" data-tap="grp|${r}|${n ? 'off' : 'on'}" role="switch" aria-checked="${n > 0}" aria-label="All ${esc(title)} lights"><span></span></button></div>
        <div style="flex:1;min-height:0;width:100%;display:grid;grid-template-columns:repeat(${keys.length},minmax(0,1fr));gap:10px;margin-top:10px">${chips}</div></section>`;
    }).join('') + '</div>';
  }

  _roomBar(room) {
    return `<nav class="roombar" aria-label="Rooms"><button class="rb ${room ? '' : 'cur'}" style="flex:none;width:70px" data-tap="nav|rooms" aria-label="All rooms" ${room ? '' : 'aria-current="page"'}>${svg('grid', 26)}</button>
      ${ROOMS.map(([r, name]) => `<button class="rb ${r === room ? 'cur' : ''}" data-tap="room|${r}" ${r === room ? 'aria-current="page"' : ''}><span class="dot ${this._roomLit(r) ? 'on' : ''}"></span>${esc(name)}</button>`).join('')}</nav>`;
  }

  _roomFacts(r) {
    const f = [];
    if (r === 'kitchen') { f.push(['Curtain', this._coverText(E.curtain)]); f.push(['Main door', this._isOn(E.mainDoor) ? 'Open' : 'Closed']); f.push(['Motion', this._isOn(E.motion) ? 'Now' : 'Clear']); }
    if (r === 'living') { f.push(['Temperature', this._num(E.temp) + '°']); f.push(['Humidity', this._num(E.hum, 0) + '%']); f.push(['Window', this._isOn(E.winLiving) ? 'Open' : 'Closed']); f.push(['DreamView', this._isOn(E.dreamview) ? 'On' : 'Off']); }
    if (r === 'bed') { f.push(['Shutters', this._coverText(E.shutters)]); f.push(['Window', this._isOn(E.winBedroom) ? 'Open' : 'Closed']); }
    if (r === 'bath') { f.push(['Bathroom window', this._isOn(E.winBath) ? 'Open' : 'Closed']); f.push(['Back door', this._isOn(E.backDoor) ? 'Open' : 'Closed']); f.push(['Middle door', this._isOn(E.middleDoor) ? 'Open' : 'Closed']); }
    if (r === 'outside') { const wt = this._at(E.weather, 'temperature'); f.push(['Weather', `${wt != null ? Math.round(wt) + '° ' : ''}${WX[this._st(E.weather)] || ''}`]); f.push(['Sunset', this._sunT('next_setting')]); f.push(['Garage', 'Last ' + this._ago(this._at(E.garage, 'last_triggered'))]); }
    if (r === 'workshop') { f.push(['Printer', this._printText()]); f.push(['Status', this._st(E.printStatus) || '–']); }
    return f;
  }

  _mosaic() {
    const tiles = ROOMS.map(([r, name, icon]) => {
      const lk = this._roomLights(r); const n = lk.filter((k) => this._on(k)).length;
      const lit = r === 'workshop' ? this._printing() : n > 0;
      const facts = this._roomFacts(r).slice(0, 2);
      const ids = lk.flatMap((k) => DEV[k][0]);
      return `<div class="mz ${lit ? 'on' : ''}" data-tap="room|${r}" role="button" tabindex="0" aria-label="${esc(name)}, ${n} lights on. Open">
        <span class="big">${svg(icon, 44, lit ? 'var(--a2)' : 'var(--ic)')}</span>
        ${lk.length ? `<button class="bb" data-tap="grp|${r}|${n ? 'off' : 'on'}" aria-label="${esc(name)}: switch lights ${n ? 'off' : 'on'}">${svg('bulb', 28, n ? 'var(--tx)' : 'var(--ic)')}</button>` : ''}
        <div style="margin-top:auto;font-size:34px;font-weight:300;color:var(--tx);line-height:1.1">${esc(name)}</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">${lk.length ? `<span class="pchip"><span class="dot ${n ? 'on' : ''}" style="width:9px;height:9px"></span>${n}/${lk.length} lights</span>` : ''}${facts.map(([a, b]) => `<span class="pchip">${esc(a)} · ${esc(b)}</span>`).join('')}</div></div>`;
    }).join('');
    return `<main style="flex:1;min-height:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:14px">${tiles}</main>`;
  }

  _room(r) {
    const keys = ROOM_DEV[r] || [];
    const lk = this._roomLights(r); const n = lk.filter((k) => this._on(k)).length;
    const icon = (ROOMS.find((x) => x[0] === r) || [])[2];
    const facts = this._roomFacts(r);
    const grp = lk.length ? `<div class="row" style="margin-top:auto;padding-top:16px;border-top:1px solid var(--line)"><span style="font-size:21px;color:var(--tx)">All lights here</span>
      <button class="swt ${n ? 'on' : ''}" data-tap="grp|${r}|${n ? 'off' : 'on'}" role="switch" aria-checked="${n > 0}" aria-label="All ${esc(NAMES[r])} lights"><span></span></button></div>` : '';
    const sorted = [...keys].sort((x, y) => (DEV[y][2] === 'shutter') - (DEV[x][2] === 'shutter'));
    return `<main class="main"><section class="card ${n ? 'on' : ''}" style="width:400px;flex:none;display:flex;flex-direction:column;gap:14px;padding:24px" aria-label="${esc(NAMES[r])}">
        <span style="width:96px;height:96px;border-radius:50%;display:grid;place-items:center;background:${n ? 'rgba(175,99,75,.35)' : 'var(--soft)'}">${svg(icon, 50, n ? 'var(--a2)' : 'var(--ic)')}</span>
        <div><div style="font-size:40px;font-weight:300;color:var(--tx);line-height:1.1">${esc(NAMES[r])}</div>
          <div style="font-size:20px;margin-top:4px;color:${n ? 'var(--a2)' : 'var(--mu)'}">${lk.length ? (n ? n + ' of ' + lk.length + ' lights on' : 'All lights off') : ''}</div></div>
        <div style="display:flex;flex-direction:column;gap:12px">${facts.map(([a, b]) => `<div class="row"><span class="muted">${esc(a)}</span><span class="white">${esc(b)}</span></div>`).join('')}</div>${grp}</section>
      <section aria-label="Devices" style="flex:1;min-width:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:196px;gap:12px;align-content:start;grid-auto-flow:row dense">
        ${sorted.map((k) => this._tile(k)).join('')}</section></main>`;
  }

  // one tile for any device
  _tile(k, extraStyle = '') {
    const [ids, name0, kind] = DEV[k];
    const id = ids[0];
    const name = esc(name0);
    if (kind === 'light') {
      const on = this._on(k); const dim = this._dimmable(k); const pct = on ? this._pct(k) : 0;
      const ticks = Array.from({ length: 16 }, (_, i) => `<i class="${i % 4 === 3 ? 'big' : ''} ${on && Math.round((i / 15) * 100) <= pct ? 'lit' : ''}"></i>`).join('');
      const dv = k === 'tv' ? `<button class="sbtn ${this._isOn(E.dreamview) ? 'sel' : ''}" style="position:absolute;right:16px;top:84px;height:44px;font-size:16px" data-tap="tgl|${E.dreamview}" aria-pressed="${this._isOn(E.dreamview)}">DreamView</button>` : '';
      return `<div class="tile ${on ? 'on' : ''}" style="${extraStyle}">
        <button class="tap" style="${dim ? 'padding-bottom:58px' : ''}" data-tap="light|${k}" data-hold="${k}" role="switch" aria-checked="${on}" aria-label="${name}, ${this._lightState(k)}. Hold for more">
          <span style="display:flex;width:100%;justify-content:space-between;align-items:center"><span class="ci">${svg(DEV[k][4], 30, on ? 'var(--a2)' : 'var(--ic)')}</span><span class="swt ${on ? 'on' : ''}" aria-hidden="true"><span></span></span></span>
          <span class="tname">${name}</span><span class="tstate">${this._lightState(k)}</span></button>${dv}
        ${dim ? `<div class="tk" data-slideh="${k}" role="slider" aria-label="${name} brightness" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" style="position:absolute;left:20px;right:20px;bottom:12px"><div class="row">${ticks}</div>${on ? `<span class="kn" style="left:${pct}%"></span>` : ''}</div>` : ''}</div>`;
    }
    if (kind === 'shutter') {
      const p = this._pos(id); const st = this._coverText(id);
      const N = 19;
      const ticks = Array.from({ length: N }, (_, i) => { const v = Math.round((1 - i / (N - 1)) * 100); return `<i class="${i % 3 === 0 ? 'big' : ''} ${v <= 100 - p ? 'lit' : ''}"></i>`; }).join('');
      return `<div class="tile ${p > 0 ? 'on' : ''}" style="${extraStyle || 'grid-column:span 2;grid-row:span 2'}"><div style="position:absolute;inset:0;padding:18px 20px;display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;align-items:center;gap:12px"><span class="ci">${svg(DEV[k][4], 28, p > 0 ? 'var(--a2)' : 'var(--ic)')}</span>
          <div style="flex:1;min-width:0;font-size:23px;color:var(--tx)">${name}</div><span class="pill ${p > 0 ? 'on' : ''}" style="font-size:17px">${st}</span></div>
        <div style="flex:1;min-height:0;display:flex;gap:22px;align-items:stretch">
          <div style="display:flex;flex-direction:column;align-items:center;font-size:15px;gap:4px" class="dim"><span>Open</span>
            <div class="vtk" data-cv="${k}" role="slider" aria-label="${name} position" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><div class="col">${ticks}</div><span class="kn" style="top:${100 - p}%"></span></div><span>Closed</span></div>
          <div style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:14px">
            <div><div class="lbl2">Position</div><div><span style="font-size:56px;font-weight:500;line-height:1;color:var(--tx)">${p}</span><span style="font-size:22px;margin-left:4px" class="muted">%</span></div></div>
            <div class="pm2"><button data-tap="cpos|${k}|-10" aria-label="Close ${name} a little">−</button><button data-tap="cpos|${k}|10" aria-label="Open ${name} a little">+</button></div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><button class="fav" data-tap="cset|${k}|50">Half</button><button class="fav" data-tap="cset|${k}|100">Open</button></div></div></div>
        <div class="ud3"><button data-tap="cover|${k}|close_cover" aria-label="Close ${name}">${chev(false)}</button><button data-tap="cover|${k}|stop_cover" aria-label="Stop ${name}"><span style="width:14px;height:14px;border-radius:3px;background:currentColor"></span></button><button data-tap="cover|${k}|open_cover" aria-label="Open ${name}">${chev(true)}</button></div>
      </div></div>`;
    }
    if (kind === 'printer') {
      const plug = this._isOn(E.printPlug); const printing = this._printing();
      return `<div class="tile ${printing ? 'on' : ''}" style="${extraStyle || 'grid-column:span 2'}"><div style="position:absolute;inset:0;padding:18px 20px;display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;align-items:center;gap:12px"><span class="ci">${svg('printer', 28, printing ? 'var(--a2)' : 'var(--ic)')}</span><div style="flex:1;font-size:23px;color:var(--tx)">${name}</div><span class="pill ${printing ? 'on' : ''}" style="font-size:17px">${esc(this._st(E.printStatus) || '–')}</span></div>
        <div style="font-size:22px;color:var(--tx);margin-top:auto">${esc(this._printText())}</div>
        ${printing ? `<div class="bar"><i style="width:${this._num(E.printProgress, 0)}%"></i></div>` : ''}
        <button class="btn ${plug ? 'sel' : ''}" style="height:56px" data-holdact="tgl|${E.printPlug}" aria-label="Printer power ${plug ? 'on' : 'off'}. Hold to switch">${svg('power', 22)}Power ${plug ? 'on' : 'off'} · hold to switch</button></div></div>`;
    }
    if (kind === 'garage') {
      const run = this._isOn(E.garage);
      return `<div class="tile ${run ? 'on' : ''}" style="${extraStyle}"><div style="position:absolute;inset:0;padding:18px 20px;display:flex;flex-direction:column;gap:8px">
        <span class="ci">${svg('garage', 28, run ? 'var(--a2)' : 'var(--ic)')}</span><span class="tname">${name}</span><span class="tstate">Last ${this._ago(this._at(E.garage, 'last_triggered'))}</span>
        <button class="btn ${run ? 'sel' : ''}" style="height:54px" data-tap="garage">Press</button></div></div>`;
    }
    return '';
  }

  _lightPop(k) {
    const id = DEV[k][0][0]; const on = this._on(k); const dim = this._dimmable(k); const pct = on ? this._pct(k) : 0;
    const modes = this._at(id, 'supported_color_modes') || [];
    const hasCt = modes.includes('color_temp'); const hasCol = modes.some((m) => ['hs', 'rgb', 'rgbw', 'rgbww', 'xy'].includes(m));
    const kmin = this._at(id, 'min_color_temp_kelvin') || 2000; const kmax = this._at(id, 'max_color_temp_kelvin') || 6500;
    const kel = this._at(id, 'color_temp_kelvin'); const mode = this._at(id, 'color_mode'); const hs = this._at(id, 'hs_color');
    const name = esc(HOME_NAME[k] || DEV[k][1]);
    const ticks = (n, lit) => Array.from({ length: n }, (_, i) => `<i class="${i % 5 === 0 ? 'big' : ''} ${lit != null && Math.round((i / (n - 1)) * 100) <= lit ? 'lit' : ''}"></i>`).join('');
    const ctPos = kel && mode === 'color_temp' ? Math.round(((kel - kmin) / (kmax - kmin)) * 100) : null;
    const huePos = hs && mode !== 'color_temp' ? Math.round((hs[0] / 360) * 100) : null;
    const SW = [['ct', 2700, '#FFD9A0', 'Warm white'], ['ct', 4000, '#FFF1DC', 'Neutral white'], ['ct', 5600, '#D6E6FF', 'Cool white'], ['hs', 0, '#F44336', 'Red'], ['hs', 30, '#FF9800', 'Orange'],
      ['hs', 55, '#FFE34D', 'Yellow'], ['hs', 120, '#4CAF50', 'Green'], ['hs', 190, '#26C6DA', 'Cyan'], ['hs', 220, '#2196F3', 'Blue'], ['hs', 275, '#9C27B0', 'Purple']]
      .filter((x) => (x[0] === 'ct' ? hasCt : hasCol));
    const isSel = (x) => on && (x[0] === 'ct' ? mode === 'color_temp' && kel && Math.abs(kel - x[1]) < 250 : hs && mode !== 'color_temp' && Math.abs(hs[0] - x[1]) < 8 && hs[1] > 50);
    return `<div class="lpw" data-tap="lpclose"><section class="lpc" role="dialog" aria-label="${name} settings" data-tap="noop">
      <div style="display:flex;align-items:center;gap:14px">
        <span style="width:60px;height:60px;border-radius:50%;display:grid;place-items:center;background:${on ? 'rgba(175,99,75,.35)' : 'var(--soft)'}">${svg(DEV[k][4], 32, on ? 'var(--a2)' : 'var(--ic)')}</span>
        <div style="flex:1;min-width:0"><div style="font-size:26px">${name}</div><div style="font-size:18px" class="muted">${on ? 'On' : 'Off'}</div></div>
        <button class="swt ${on ? 'on' : ''}" data-tap="light|${k}" role="switch" aria-checked="${on}" aria-label="${name}"><span></span></button>
        <button data-tap="lpclose" aria-label="Close" style="width:52px;height:52px;border-radius:50%;border:none;background:var(--soft2);color:var(--tx);font-size:22px;padding:0">✕</button></div>
      ${dim ? `<div class="lbl">Brightness</div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:-8px"><div><span style="font-size:60px;font-weight:500;line-height:1">${pct}</span><span style="font-size:22px;margin-left:4px" class="muted">%</span></div>
        <div class="pm"><button data-tap="bstep|${k}|-10" aria-label="Dimmer">−</button><button data-tap="bstep|${k}|10" aria-label="Brighter">+</button></div></div>
      <div class="tk" data-slideh="${k}" role="slider" aria-label="${name} brightness" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div class="row">${ticks(21, on ? pct : null)}</div>${on ? `<span class="kn" style="left:${pct}%"></span>` : ''}</div>
      <div class="scale"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div>` : ''}
      ${hasCt ? `<div class="lbl">Colour temperature</div>
      <div class="tk ctk" data-ct="${k}|${kmin}|${kmax}" role="slider" aria-label="${name} colour temperature" style="background:linear-gradient(90deg,rgba(255,180,90,.3),var(--soft),rgba(150,190,255,.3));border-radius:999px">
        <div class="row" style="padding:0 10px">${ticks(11, null)}</div>${ctPos != null ? `<span class="kn" style="left:${ctPos}%;background:#FFE2B8"></span>` : ''}</div>
      <div class="scale"><span>Warm</span><span>${kel && mode === 'color_temp' ? kel + ' K' : ''}</span><span>Cool</span></div>` : ''}
      ${hasCol ? `<div class="lbl">Colour</div><div class="hue" data-hue="${k}" role="slider" aria-label="${name} colour">${huePos != null ? `<span class="kn" style="left:${huePos}%;background:hsl(${Math.round(hs[0])},100%,50%)"></span>` : ''}</div>` : ''}
      ${SW.length ? `<div class="sw">${SW.map((x) => `<button class="${isSel(x) ? 'sel' : ''}" style="background:${x[2]}" data-tap="lcol|${k}|${x[0]}:${x[1]}" aria-label="${x[3]}">${isSel(x) ? '✓' : ''}</button>`).join('')}</div>` : ''}
      ${!dim && !hasCt && !hasCol ? '<div style="font-size:18px" class="muted">This light is on/off only.</div>' : ''}
    </section></div>`;
  }
