
  // ================= LIGHTS =================
  _lights() {
    const RL = [['kitchen', 'Kitchen', ['kitchen', 'cabinet', 'rack', 'pc']], ['living', 'Living room', ['living', 'desk', 'tv']], ['bed', 'Bedroom', ['bedroom', 'closet']],
      ['bath', 'Bath & hall', ['bath', 'hall']], ['outside', 'Outside', ['entrance', 'outdoor']]];
    const sel = RL.find((r) => r[0] === this._ui.lsel) || RL[0];
    const rows = RL.map(([rk, name, keys]) => {
      const n = keys.filter((k) => this._on(k)).length; const cur = rk === sel[0];
      const dots = keys.map((k) => `<button class="rd ${this._on(k) ? 'on' : ''}" data-tap="light|${k}" aria-label="${esc(DEV[k][1])}, ${this._on(k) ? 'on' : 'off'}">${svg(DEV[k][4], 22, this._on(k) ? '#FBF7EF' : 'var(--ic)')}</button>`).join('');
      return `<div class="lr ${cur ? 'cur' : ''} ${n ? 'lit' : ''}"><button data-tap="lsel|${rk}" ${cur ? 'aria-current="page"' : ''} style="flex:1;min-width:0;display:flex;align-items:center;gap:12px;border:none;background:transparent;padding:0;text-align:left">
        <span class="hm">${svg('house', 22, n ? 'var(--a2)' : 'var(--ic)')}</span><span style="min-width:0"><span style="display:block;font-size:21px;color:var(--tx);white-space:nowrap">${name}</span>
        <span style="display:block;font-size:16px" class="muted">${n ? n + ' of ' + keys.length + ' on' : 'All off'}</span></span></button><div style="display:flex;gap:6px">${dots}</div></div>`;
    }).join('');
    const nSel = sel[2].filter((k) => this._on(k)).length;
    const tiles = sel[2].map((k) => {
      const on = this._on(k); const dim = this._dimmable(k); const pct = on ? this._pct(k) : 0; const name = esc(HOME_NAME[k] || DEV[k][1]);
      const ticks = Array.from({ length: 16 }, (_, i) => `<i class="${i % 4 === 3 ? 'big' : ''} ${on && Math.round((i / 15) * 100) <= pct ? 'lit' : ''}"></i>`).join('');
      const dv = k === 'tv' ? `<button class="sbtn ${this._isOn(E.dreamview) ? 'sel' : ''}" style="height:44px;font-size:16px;margin-left:auto;margin-right:10px" data-tap="tgl|${E.dreamview}" aria-pressed="${this._isOn(E.dreamview)}">DreamView</button>` : '';
      return `<div class="lt ${on ? 'on' : ''}" data-hold="${k}">
        <div style="display:flex;align-items:center"><span class="ci">${svg(DEV[k][4], 30, on ? 'var(--a2)' : 'var(--ic)')}</span>${dv}
          <button class="swt ${on ? 'on' : ''}" style="${dv ? '' : 'margin-left:auto'}" data-tap="light|${k}" role="switch" aria-checked="${on}" aria-label="${name}"><span></span></button></div>
        <div style="margin-top:12px"><div style="font-size:24px;color:var(--tx)">${name}</div><div style="font-size:18px;color:${on ? 'var(--a2)' : 'var(--mu)'}">${this._lightState(k)}</div></div>
        ${dim ? `<div class="tk" style="margin-top:auto" data-slideh="${k}" role="slider" aria-label="${name} brightness" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div class="row">${ticks}</div>${on ? `<span class="kn" style="left:${pct}%"></span>` : ''}</div>` : ''}</div>`;
    }).join('');
    return `<main style="flex:1;min-height:0;display:grid;grid-template-columns:420px 1fr;gap:30px">
      <nav aria-label="Rooms" style="display:flex;flex-direction:column;gap:10px;min-height:0">${rows}
        <div style="margin-top:auto;display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <button class="btn" style="height:64px" data-tap="bedtime">${svg('moon', 24)}Bedtime</button>
          <button class="btn ${this._movie() ? 'sel' : ''}" style="height:64px" data-tap="movie">${svg('movie', 24)}${this._movie() ? 'Movie on' : 'Movie'}</button>
          <button class="btn" style="height:64px;grid-column:1/3" data-tap="${this._lightsOn() ? 'alloff' : 'allon'}">${svg(this._lightsOn() ? 'power' : 'bulb', 24)}${this._lightsOn() ? 'All lights off · ' + this._lightsOn() + ' on' : 'All lights on'}</button></div></nav>
      <section aria-label="${sel[1]}" style="display:flex;flex-direction:column;gap:12px;min-height:0">
        <div class="onbg" style="height:70px;flex:none;display:flex;align-items:center;justify-content:space-between;padding:0 6px">
          <div><div style="font-size:34px;font-weight:300;color:var(--tx);line-height:1.1">${sel[1]}</div><div style="font-size:18px" class="muted">${nSel ? nSel + ' of ' + sel[2].length + ' on' : 'All off'}</div></div>
          <button class="swt ${nSel ? 'on' : ''}" data-tap="grp|${sel[0]}|${nSel ? 'off' : 'on'}" role="switch" aria-checked="${nSel > 0}" aria-label="Whole ${sel[1]}"><span></span></button></div>
        <div style="flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:${sel[2].length > 2 ? 'minmax(0,1fr)' : '240px'};gap:12px;align-content:start">${tiles}</div></section></main>`;
  }

  // ================= CAMERAS (pictures only, never sound) =================
  _cameras() {
    const c = this._ui.cam;
    const per = (cam) => (cam[2] && this._isOn(cam[2])) || this._isOn(cam[3]);
    const tiles = CAMS.map((cam, i) => `<button data-tap="cam|${i}" class="camt" aria-label="${esc(cam[1])} camera. Tap to enlarge">
        <img class="camimg" data-cam="${cam[0]}" alt="${esc(cam[1])} camera">
        <span class="label" style="left:14px;top:14px"><span class="dot ${per(cam) ? 'red' : ''}"></span>${esc(cam[1])}</span>
        <span class="label" style="left:14px;bottom:14px;font-size:17px">Motion ${esc(this._ago(this._s(cam[3])?.last_changed))}</span></button>`).join('');
    let big = '';
    if (c != null) {
      const [id, name] = CAMS[c];
      big = `<section role="dialog" aria-label="${esc(name)}" class="camt" style="grid-column:1/3;grid-row:1/3">
        <img class="camimg" data-cam="${id}" data-big="1" style="object-fit:contain" alt="${esc(name)}">
        <span class="label" style="left:16px;top:16px;font-size:22px"><span class="dot red"></span>${esc(name)}</span>
        <div style="position:absolute;right:16px;top:16px;display:flex;gap:10px">
          <button class="sbtn" style="width:64px;height:64px;font-size:28px" data-tap="camstep|-1" aria-label="Previous camera">‹</button>
          <button class="sbtn" style="width:64px;height:64px;font-size:28px" data-tap="camstep|1" aria-label="Next camera">›</button>
          <button class="sbtn" style="height:64px;padding:0 26px;font-size:21px" data-tap="camclose">Back</button></div></section>`;
    }
    const paused = this._camPaused;
    return `<main style="flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:14px;position:relative">${big || tiles}
      ${paused ? '<button class="btn" data-tap="camwake" style="color:#fff;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);height:72px;padding:0 30px;background:rgba(10,12,16,.85)">Paused to save power · tap to refresh</button>' : ''}</main>`;
  }

  _camRefresh(first) {
    if (this._ui.view !== 'cameras' || document.hidden) return;
    if (!first && Date.now() - (this._camSeen || 0) > 180000) { if (!this._camPaused) { this._camPaused = true; this._sig = null; this._render(); } return; }
    this.shadowRoot.querySelectorAll('img[data-cam]').forEach((img) => {
      if (img._busy) return;
      const pic = this._at(img.dataset.cam, 'entity_picture');
      if (!pic) return;
      const url = `${pic}${pic.includes('?') ? '&' : '?'}width=${img.dataset.big ? 1280 : 640}&_t=${Date.now()}`;
      img._busy = true;
      const pre = new Image();
      pre.onload = () => { img.src = url; img._busy = false; };
      pre.onerror = () => { img._busy = false; };
      pre.src = url;
    });
  }

  // ================= CLIMATE =================
  _climate() {
    const sys = this._isOn(E.heatingSys); const burner = this._isOn(E.burner); const hw = this._isOn(E.hotWater);
    const target = this._pend[E.climate] ?? this._at(E.climate, 'temperature');
    const comfort = this._pend[E.comfort] ?? this._st(E.comfort); const night = this._pend[E.nightT] ?? this._st(E.nightT);
    const hrs = (id) => { const h = parseFloat(this._st(id)); if (isNaN(h)) return '–'; const m = Math.round(h * 60); return m >= 60 ? Math.floor(m / 60) + ' h ' + pad(m % 60) : m + ' min'; };
    const tm = (id) => (this._st(id) || '').slice(0, 5) || '–';
    const step = (label, val, tap) => `<div style="display:flex;flex-direction:column;gap:8px"><div class="lbl2">${label}</div>
      <div style="display:grid;grid-template-columns:72px 1fr 72px;gap:8px;align-items:center"><button class="sbtn" style="height:68px;font-size:30px" data-tap="${tap}|-0.5" aria-label="Lower ${label}">−</button>
        <div style="text-align:center;font-size:44px;font-weight:300;color:var(--tx)">${val ?? '–'}°</div><button class="sbtn" style="height:68px;font-size:30px" data-tap="${tap}|0.5" aria-label="Raise ${label}">+</button></div></div>`;
    return `<main style="flex:1;min-height:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px">
      <section class="card ${sys ? 'on' : ''}" style="display:flex;flex-direction:column;gap:14px;padding:22px" aria-label="Heating">
        <div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div class="lbl2">Oil burner</div><div class="h2" style="font-size:28px">Heating</div></div>
          <button class="swt ${sys ? 'on' : ''}" data-tap="tgl|${E.heatingSys}" role="switch" aria-checked="${sys}" aria-label="Heating"><span></span></button></div>
        <div><div class="lbl2">Inside now</div><div style="font-size:84px;font-weight:300;line-height:1;color:var(--tx)">${this._num(E.temp)}°</div>
          <div style="font-size:20px;margin-top:6px;color:${burner ? 'var(--hot)' : sys ? 'var(--a2)' : 'var(--mu)'}">${!sys ? 'Off' : burner && !hw ? 'Burner running' : 'Waiting · burner off'}</div></div>
        <div style="margin-top:auto">${step('Set to', target, `temp|${E.climate}`)}</div>
        <div class="row" style="font-size:18px"><span class="muted">Burner today</span><span class="white">${hrs(E.burnHeat)} · ${this._num(E.oil, 1)} L</span></div></section>
      <section class="card ${hw ? 'on' : ''}" style="display:flex;flex-direction:column;gap:14px;padding:22px" aria-label="Hot water">
        <div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div class="lbl2">Boiler</div><div class="h2" style="font-size:28px">Hot water</div></div>
          <button class="swt ${hw ? 'on' : ''}" data-tap="tgl|${E.hotWater}" role="switch" aria-checked="${hw}" aria-label="Hot water"><span></span></button></div>
        <span style="width:120px;height:120px;border-radius:50%;display:grid;place-items:center;margin:10px auto;background:${hw ? 'rgba(175,99,75,.35)' : 'var(--soft)'}">${svg('drop', 64, hw ? 'var(--a2)' : 'var(--ic)')}</span>
        <div style="text-align:center;font-size:26px;color:${hw ? 'var(--a2)' : 'var(--mu)'}">${hw ? 'Heating water' : 'Off'}</div>
        <div style="margin-top:auto;display:flex;flex-direction:column;gap:12px">
          <div class="row"><span class="muted">Burner for water today</span><span class="white">${hrs(E.burnWater)}</span></div>
          <div class="row"><span class="muted">Boiler relay</span><span class="white">${this._num(E.boilerT, 0)}°</span></div></div></section>
      <div style="display:flex;flex-direction:column;gap:14px;min-height:0">
        <section class="card" style="display:flex;flex-direction:column;gap:14px;padding:22px" aria-label="Day and night">
          <div class="h2">Day &amp; night</div>${step('Day', comfort, `num|${E.comfort}`)}${step(`Night ${tm(E.nightStart)}–${tm(E.nightEnd)}`, night, `num|${E.nightT}`)}</section>
        <section class="card" style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:14px;padding:20px 22px" aria-label="Sensors">
          <div class="row"><span class="muted">Living room</span><span class="white">${this._num(E.temp)}° · ${this._num(E.hum, 0)}%</span></div>
          <div class="row"><span class="muted">Outside</span><span class="white">${this._at(E.weather, 'temperature') ?? '–'}° · ${esc(WX[this._st(E.weather)] || '')}</span></div></section></div></main>`;
  }

  // ================= WEATHER =================
  _sunT(k) { const d = new Date(this._at(E.sun, k)); return isNaN(d) ? '–' : hhmm(d); }
  _weather() {
    const a = this._s(E.weather)?.attributes || {};
    const cond = this._st(E.weather);
    const daily = (this._fc && this._fc.daily) || [];
    const hourly = ((this._fc && this._fc.hourly) || []).slice(0, 10);
    const day0 = daily[0] || {};
    const info = (l, v) => `<div style="display:flex;flex-direction:column;gap:2px"><span style="font-size:16px" class="dim">${l}</span><span style="font-size:23px;color:var(--tx)">${v}</span></div>`;
    const hours = hourly.map((f) => { const d = new Date(f.datetime); return `<div style="flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 0">
        <span style="font-size:17px" class="dim">${pad(d.getHours())}:00</span>${wxIcon(f.condition, 34)}<span style="font-size:22px;color:var(--tx)">${Math.round(f.temperature)}°</span>
        <span style="font-size:15px;color:${(f.precipitation_probability || 0) >= 40 ? 'var(--a2)' : 'var(--mu)'}">${f.precipitation_probability != null ? f.precipitation_probability + '%' : ''}</span></div>`; }).join('');
    const days = daily.slice(0, 6).map((f, i) => { const d = new Date(f.datetime); const name = i === 0 ? 'Today' : d.toLocaleDateString('en-GB', { weekday: 'short' });
      return `<div class="card ${i === 0 ? 'on' : ''}" style="flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:14px 6px">
        <span style="font-size:21px;color:var(--tx)">${name}</span>${wxIcon(f.condition, 60)}
        <span style="font-size:34px;font-weight:300;color:var(--tx)">${Math.round(f.temperature)}°</span><span style="font-size:19px" class="dim">${f.templow != null ? Math.round(f.templow) + '°' : ''}</span>
        <span style="font-size:16px;color:${(f.precipitation || 0) > 0.5 ? 'var(--a2)' : 'var(--mu)'}">${f.precipitation != null ? f.precipitation + ' mm' : ''}</span></div>`; }).join('');
    return `<main style="flex:1;min-height:0;display:grid;grid-template-columns:440px 1fr;grid-template-rows:auto 1fr;gap:12px">
      <section class="card" style="grid-row:1/3;padding:24px;display:flex;flex-direction:column;gap:18px" aria-label="Weather now">
        <div class="lbl2">Tragaki · now</div>
        <div style="display:flex;align-items:center;gap:20px">${wxIcon(cond, 100, 'var(--tx)')}<div><div style="font-size:88px;font-weight:300;line-height:1;color:var(--tx)">${a.temperature != null ? Math.round(a.temperature) : '–'}°</div>
          <div style="font-size:24px" class="muted">${esc(WX[cond] || cond || '')}</div></div></div>
        <div style="font-size:20px" class="muted">${day0.temperature != null ? 'Today ' + Math.round(day0.temperature) + '° / ' + (day0.templow != null ? Math.round(day0.templow) + '°' : '–') : ''}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:auto">
          ${info('Humidity', a.humidity != null ? a.humidity + '%' : '–')}${info('Wind', a.wind_speed != null ? Math.round(a.wind_speed) + ' ' + (a.wind_speed_unit || 'km/h') + ' ' + BEAR(a.wind_bearing) : '–')}
          ${info('Pressure', a.pressure != null ? Math.round(a.pressure) + ' ' + (a.pressure_unit || 'hPa') : '–')}${info('Inside', this._num(E.temp) + '°')}
          ${info('Sunrise', this._sunT('next_rising'))}${info('Sunset', this._sunT('next_setting'))}</div></section>
      <section class="card" style="padding:8px 12px;display:flex" aria-label="Next hours">${hours || '<div class="muted" style="padding:20px;font-size:20px">Loading forecast…</div>'}</section>
      <section style="display:flex;gap:10px;min-height:0" aria-label="Next days">${days}</section></main>`;
  }

  // ================= ALARM =================
  _alarm() {
    const al = this._st(E.alarm); const armed = ['armed_away', 'armed_home'].includes(al); const trig = al === 'triggered'; const pend = ['pending', 'arming'].includes(al);
    const n = this._code.length;
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clr', '0', 'del'];
    const kp = keys.map((k) => `<button class="${k.length > 1 ? 'fn' : ''}" data-tap="kp|${k}" aria-label="${k === 'clr' ? 'Clear' : k === 'del' ? 'Delete' : k}">${k === 'clr' ? 'C' : k === 'del' ? '⌫' : k}</button>`).join('');
    const sens = SENSORS.map(([id, name, kind]) => {
      const on = this._isOn(id);
      const st = kind === 'motion' ? (on ? 'Motion' : 'Clear') : (on ? 'Open' : 'Closed');
      const ic = kind === 'door' ? 'door' : kind === 'window' ? 'window' : 'motion';
      const bad = on && kind !== 'motion';
      return `<div class="tile ${bad ? '' : ''}" style="display:flex;align-items:center;gap:14px;padding:14px 16px;${bad ? 'border-color:#E5484D;background:var(--badbg)' : ''}">
        <span class="ci" style="${bad ? 'background:#E5484D' : on ? 'background:rgba(175,99,75,.35)' : 'background:rgba(78,209,154,.18)'}">${svg(ic, 28, bad ? '#2a0606' : on ? 'var(--a2)' : 'var(--ok)')}</span>
        <div style="min-width:0"><div style="font-size:21px;color:var(--tx);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(name)}</div><div style="font-size:17px" class="muted">${st} · ${this._ago(this._s(id)?.last_changed)}</div></div></div>`;
    }).join('');
    const col = trig ? 'var(--badtx)' : armed ? 'var(--a2)' : pend ? 'var(--warn)' : 'var(--ok)';
    return `<main class="main">
      <section class="card" style="width:650px;flex:none;display:flex;flex-direction:column;gap:14px;padding:20px" aria-label="Keypad">
        <div class="code" aria-live="polite">${n ? Array.from({ length: n }, () => '<i></i>').join('') : (this._msg || 'Enter code')}</div>
        <div class="kp" style="flex:1;min-height:0;grid-auto-rows:1fr">${kp}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <button class="btn ${armed ? 'sel' : ''}" style="height:72px;font-size:24px" data-tap="arm">${svg('lock', 26)}Arm</button>
          <button class="btn" style="height:72px;font-size:24px;border-color:#4ED19A" data-tap="disarm">${svg('shieldok', 26)}Disarm</button></div></section>
      <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:14px">
        <section class="card ${armed ? 'on' : ''}" style="display:flex;align-items:center;gap:24px;padding:22px 26px;${trig ? 'border-color:#E5484D;background:var(--badbg)' : ''}" aria-label="Alarm status">
          <span style="width:110px;height:110px;border-radius:50%;display:grid;place-items:center;background:var(--soft)">${svg(armed || trig ? 'lock' : 'shieldok', 60, col)}</span>
          <div><div style="font-size:52px;font-weight:500;line-height:1;color:${col}">${esc((ALARM[al] || al || '–').toUpperCase())}</div>
            <div style="font-size:21px;margin-top:8px" class="muted">${armed ? 'Doors, windows and motion are watched' : trig ? 'Enter the code to stop it' : pend ? 'Enter the code' : 'Doors and motion are not watched'}</div></div></section>
        <section style="flex:1;min-height:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:minmax(0,1fr);gap:12px" aria-label="Sensors">${sens}</section></div></main>`;
  }

  // ================= SYSTEM =================
  async _loadLog() {
    if (!this._hass || this._logBusy) return;
    this._logBusy = true;
    try {
      const start = new Date(Date.now() - 12 * 3600 * 1000).toISOString();
      const ev = await this._hass.callWS({ type: 'logbook/get_events', start_time: start, end_time: new Date().toISOString(), entity_ids: Object.keys(LOGE) });
      const out = [];
      (ev || []).forEach((e) => {
        const m = LOGE[e.entity_id]; if (!m || e.state == null) return;
        const [label, k] = m; const s = e.state; let x = null;
        if (e.entity_id === E.alarm) x = ALARM[s] ? 'Alarm ' + ALARM[s].toLowerCase() : null;
        else if (e.entity_id.startsWith('cover.')) x = ['open', 'closed'].includes(s) ? `${label} ${s}` : null;
        else if (e.entity_id.startsWith('binary_sensor.')) x = s === 'on' ? `${label} opened` : s === 'off' ? `${label} closed` : null;
        else if (e.entity_id.startsWith('script.')) x = s === 'on' ? `${label} pressed` : null;
        else if (['on', 'off'].includes(s)) x = `${label} ${s}`;
        if (x) out.push({ when: e.when, t: hhmm(new Date(e.when * 1000)), k, x });
      });
      this._log = out.sort((a, b) => b.when - a.when);
    } catch (err) { this._log = []; console.warn('tragaki-v3 log', err); }
    this._logBusy = false; this._sig = null; this._render();
  }

  _system() {
    if (!this._log && !this._logBusy) this._loadLog();
    const st = Object.entries(this._hass.states);
    const updOn = st.filter(([id, x]) => id.startsWith('update.') && x.state === 'on').map(([, x]) => x);
    const offN = st.filter(([id, x]) => x.state === 'unavailable' && /^(light|cover|climate|camera|switch|binary_sensor)\./.test(id)).length;
    const netOk = this._isOn(E.internet) && this._isOn(E.z2m) && this._isOn(E.zigbee);
    const bk = new Date(this._st(E.bkLast));
    const g = (hi, label, big, sub) => `<div class="card ${hi ? 'on' : ''}" style="display:flex;flex-direction:column;gap:4px;padding:16px 18px"><span class="lbl2">${label}</span><span style="font-size:26px;color:var(--tx);line-height:1.2">${big}</span><span style="font-size:17px" class="muted">${sub}</span></div>`;
    const f = this._ui.flt;
    const rows = (this._log || []).filter((e) => f === 'all' || e.k === f).slice(0, 50);
    const bats = BATTERIES.map(([id, name]) => { const v = parseFloat(this._st(id)); return [name, v]; }).filter((b) => !isNaN(b[1])).sort((a, b) => a[1] - b[1]);
    const tb = parseFloat(this._st(E.tabBat));
    return `<main style="flex:1;min-height:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:auto 1fr;gap:12px">
      ${g(false, 'Home Assistant', esc(this._at(E.coreUpd, 'installed_version') || '–'), `CPU ${this._num(E.cpu, 0)}% · ${this._num(E.cpuT, 0)}° · RAM ${this._num(E.ram, 1)} GB`)}
      ${g(!netOk, 'Network', `<span class="dot ${netOk ? 'ok' : 'red'}" style="margin-right:10px"></span>${netOk ? 'All connected' : 'Check Zigbee'}`, `Internet ${this._isOn(E.internet) ? '✓' : '✗'} · Z2M ${this._isOn(E.z2m) ? '✓' : '✗'} · ${offN} offline`)}
      ${g(updOn.length > 0, 'Updates', updOn.length ? updOn.length + ' waiting' : 'Up to date', esc(updOn.slice(0, 2).map((u) => u.attributes.friendly_name).join(', ') || 'Nothing to do'))}
      ${g(false, 'Last backup', isNaN(bk) ? '–' : bk.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }), isNaN(bk) ? '' : hhmm(bk))}
      <section class="card" style="grid-column:1/3;display:flex;flex-direction:column;gap:10px;min-height:0;padding:18px 20px" aria-label="Activity">
        <div style="display:flex;justify-content:space-between;align-items:center"><span class="h2">Activity · 12 hours</span>
          <div style="display:flex;gap:6px">${FILTERS.map(([kk, nn]) => `<button class="sbtn ${f === kk ? 'sel' : ''}" style="height:44px;font-size:16px;border-radius:999px" data-tap="flt|${kk}" aria-pressed="${f === kk}">${nn}</button>`).join('')}</div></div>
        <div class="scroll" style="flex:1;min-height:0">${rows.map((e) => `<div class="lrow"><span class="dim">${e.t}</span><span class="dot ${e.k === 'light' ? 'on' : e.k === 'sec' ? 'red' : ''}"></span><span>${esc(e.x)}</span></div>`).join('') || `<div class="muted" style="font-size:19px">${this._log ? 'Nothing yet' : 'Loading…'}</div>`}</div></section>
      <section class="card" style="display:flex;flex-direction:column;gap:10px;min-height:0;padding:18px 20px" aria-label="Batteries">
        <span class="h2">Batteries</span><div class="scroll" style="flex:1;min-height:0;display:flex;flex-direction:column;gap:10px">${bats.map(([nm, v]) => `<div class="row" style="font-size:18px"><span>${esc(nm)}</span><span style="color:${v < 20 ? 'var(--badtx)' : v < 40 ? 'var(--warn)' : 'var(--tx)'}">${Math.round(v)}%</span></div>`).join('')}</div></section>
      <section class="card" style="display:flex;flex-direction:column;gap:12px;padding:18px 20px" aria-label="This tablet">
        <span class="h2">This tablet</span><div style="font-size:40px;font-weight:300;color:var(--tx)">${isNaN(tb) ? '–' : Math.round(tb) + '%'}</div><div style="font-size:17px" class="muted">Battery · kitchen</div>
        <button class="btn" style="height:58px;margin-top:auto" data-tap="press|${E.tabRestart}|Restarting…">Restart browser</button>
        <button class="btn" style="height:58px" data-tap="press|${E.tabCache}|Cache cleared">Clear cache</button>
        <div style="font-size:15px" class="dim">${esc(this._msg2 || 'Tablet v3 · card ' + V3)}</div></section></main>`;
  }

  // ================= POWER =================
  async _loadPower() {
    if (!this._hass || this._pwBusy) return;
    this._pwBusy = true;
    try {
      const now = new Date();
      const st = await this._hass.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(now - 24 * 3600e3).toISOString(), end_time: now.toISOString(),
        statistic_ids: [E.totalW], period: '5minute', types: ['mean', 'max'] });
      const mid = new Date(now); mid.setHours(0, 0, 0, 0);
      const rows = st[E.totalW] || [];
      this._pw = { t: Date.now(), w: rows.map((x) => [x.start, x.mean, x.max]), peak: rows.filter((x) => x.start >= mid.getTime()).reduce((m, x) => Math.max(m, x.max || 0), 0) };
    } catch (e) { console.warn('tragaki-v3 power', e); this._pw = this._pw || { t: Date.now(), w: [] }; }
    this._pwBusy = false; this._sig = null; this._render();
  }

  _power() {
    if (!this._pw && !this._pwBusy) this._loadPower();
    const pw = this._pw || {};
    const kw = (w) => (isNaN(w) ? '–' : w >= 1000 ? (w / 1000).toFixed(2) + ' kW' : Math.round(w) + ' W');
    const W = parseFloat(this._st(E.totalW));
    const pts = (pw.w || []).filter((p) => p[1] != null);
    let chart = '<div style="height:200px" class="muted">Loading…</div>';
    if (pts.length > 2) {
      const cw = 800, ch = 200, t0 = pts[0][0], t1 = pts[pts.length - 1][0];
      const mx = Math.max(500, ...pts.map((p) => p[1])) * 1.1;
      const X = (t) => ((t - t0) / Math.max(1, t1 - t0)) * cw, Y = (w) => ch - (w / mx) * ch;
      const line = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('');
      chart = `<svg viewBox="0 0 ${cw} ${ch}" width="100%" height="200" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#AF634B" stop-opacity=".5"/><stop offset="1" stop-color="#AF634B" stop-opacity="0"/></linearGradient></defs>
        <path d="${line}L${cw},${ch}L0,${ch}Z" fill="url(#pg)"/><path d="${line}" fill="none" stroke="#F0B49E" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>`;
    }
    const part = (label, id) => `<div class="row"><span class="muted">${label}</span><span class="white" style="font-size:24px">${kw(parseFloat(this._st(id)))}</span></div>`;
    const stat = (label, val, sub) => `<div class="card" style="display:flex;flex-direction:column;gap:4px;padding:16px 18px"><span class="lbl2">${label}</span><span style="font-size:34px;font-weight:300;color:var(--tx);line-height:1.15">${val}</span><span style="font-size:18px" class="muted">${sub}</span></div>`;
    return `<main style="flex:1;min-height:0;display:grid;grid-template-columns:380px 1fr;grid-template-rows:1fr auto;gap:12px">
      <section class="card on" style="display:flex;flex-direction:column;gap:14px;padding:22px" aria-label="Now">
        <div class="lbl2">Whole house now</div><div style="display:flex;align-items:center;gap:12px">${svg('bolt', 50, 'var(--a2)')}<span style="font-size:68px;font-weight:300;color:var(--tx);line-height:1">${kw(W)}</span></div>
        <div style="margin-top:auto;display:flex;flex-direction:column;gap:14px">${part('House meter', E.homeW)}${part('PC &amp; Daikin', E.acW)}${part('Rack', E.rackW)}</div></section>
      <section class="card" style="display:flex;flex-direction:column;gap:10px;padding:20px 22px" aria-label="Last 24 hours">
        <div style="display:flex;justify-content:space-between"><span class="h2">Last 24 hours</span><span style="font-size:19px" class="muted">Peak today ${pw.peak ? kw(pw.peak) : '–'}</span></div>
        <div style="margin-top:auto">${chart}</div><div style="display:flex;justify-content:space-between;font-size:16px" class="dim"><span>24 h ago</span><span>12 h</span><span>now</span></div></section>
      <section style="grid-column:1/3;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px" aria-label="Totals">
        ${stat('Today', this._num(E.kwhToday, 1) + ' kWh', '€' + this._num(E.costToday, 2))}${stat('This month', this._num(E.kwhMonth, 0) + ' kWh', '€' + this._num(E.costMonth, 2))}
        ${stat('Heating today', (() => { const h = parseFloat(this._st(E.burnHeat)); return isNaN(h) ? '–' : Math.round(h * 60) + ' min'; })(), 'Oil ' + this._num(E.oil, 1) + ' L')}
        ${stat('Lights on', String(this._lightsOn()), this._lightsOn() ? 'tap Lights to switch off' : 'all off')}</section></main>`;
  }

  // ================= SCREENSAVER (clock, date, 3 days; no picture) =================
  _ssRender() {
    const r = this.shadowRoot;
    if (!r.querySelector('.ss')) {
      r.innerHTML = `<style>
        :host{display:block}
        .ss{position:fixed;inset:0;z-index:100;overflow:hidden;font-family:Poppins,system-ui,sans-serif;color:#fff;user-select:none;cursor:none;
          background:radial-gradient(ellipse 70% 60% at 85% 0%,rgba(175,99,75,.22),transparent 70%),radial-gradient(ellipse 60% 60% at 0% 100%,rgba(60,80,120,.2),transparent 70%),#0B0C0F}
        .ss.night{filter:brightness(.55)}
        .box{position:absolute;left:6vw;top:10vh;transition:transform 2s ease}
        .greet{font-size:min(3.4vw,5.4vh);font-weight:300;opacity:.9}.greet b{font-weight:400;color:#F0B49E}
        .time{font-size:min(18vw,30vh);font-weight:200;line-height:.95;letter-spacing:-.02em}
        .date{margin-top:1.4vh;font-size:min(3vw,4.8vh);font-weight:300;opacity:.88}
        .wxb{position:absolute;left:5vw;right:4vw;bottom:7vh;display:flex;gap:2.4vw;align-items:center;transition:transform 2s ease}
        .now{display:flex;align-items:center;gap:1.4vw;font-size:min(4vw,6.5vh);font-weight:300}
        .d{display:flex;flex-direction:column;gap:.8vh;padding-left:2.2vw;border-left:1px solid rgba(255,255,255,.2)}
        .dn{font-size:min(1.6vw,2.6vh);letter-spacing:.14em;text-transform:uppercase;opacity:.7}
        .dr{display:flex;align-items:center;gap:1vw;white-space:nowrap;font-size:min(2.4vw,3.8vh);font-weight:300}.dl{opacity:.55}
      </style><div class="ss"><div class="box"><div class="greet"></div><div class="time"></div><div class="date"></div></div><div class="wxb"></div></div>`;
      r.querySelector('.ss').addEventListener('click', () => { if (window.fully && typeof window.fully.stopScreensaver === 'function') window.fully.stopScreensaver(); });
    }
    const now = new Date(); const h = now.getHours();
    const el = (q) => r.querySelector(q);
    el('.ss').classList.toggle('night', h >= 23 || h < 7);
    el('.greet').innerHTML = `${h < 5 ? 'Good night' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'}, <b>Chris</b>`;
    const t = hhmm(now);
    if (el('.time').textContent !== t) {
      el('.time').textContent = t;
      const m = now.getMinutes();
      el('.box').style.transform = `translate(${(m % 5) * 6}px, ${(m % 3) * 6}px)`;
      el('.wxb').style.transform = `translate(${-(m % 4) * 6}px, ${-(m % 3) * 5}px)`;
    }
    el('.date').textContent = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    const a = this._s(E.weather)?.attributes || {};
    const days = ((this._fc && this._fc.daily) || []).slice(1, 5);
    const html = `<div class="now">${wxIcon(this._st(E.weather), 64, '#fff')}<span>${a.temperature != null ? Math.round(a.temperature) + '°' : '–'}</span></div>` + days.map((f) => `<div class="d"><span class="dn">${new Date(f.datetime).toLocaleDateString('en-GB', { weekday: 'short' })}</span>
      <span class="dr">${wxIcon(f.condition, 36, '#fff')}<span>${Math.round(f.temperature)}°<span class="dl"> / ${f.templow != null ? Math.round(f.templow) + '°' : ''}</span></span></span></div>`).join('')
      + `<div class="d sun"><span class="dr">${svg('sunrise', 30, '#F0B49E')}<span>${this._sunT('next_rising')}</span></span><span class="dr">${svg('sunset', 30, '#F0B49E')}<span>${this._sunT('next_setting')}</span></span></div>`;
    if (el('.wxb').dataset.h !== html) { el('.wxb').innerHTML = html; el('.wxb').dataset.h = html; }
  }

  // ---------- actions ----------
  _setUi(p) { Object.assign(this._ui, p); this._sig = null; this._render(); }

  _toggle(id) { const on = this._isOn(id); this._call('homeassistant', on ? 'turn_off' : 'turn_on', { entity_id: id }); }

  _lightTap(k) {
    if (k === 'bedroom') { this._call('script', 'turn_on', { entity_id: E.bedToggle }); return; }
    if (k === 'cabinet' && !this._on(k)) { this._cabinetOn(); return; }
    this._call('homeassistant', this._on(k) ? 'turn_off' : 'turn_on', { entity_id: DEV[k][0] });
  }

  // cabinet (Govee) always starts in proper white 5000K 100%, same as the Aqara button
  _cabinetOn() { this._call('light', 'turn_on', { entity_id: DEV.cabinet[0][0], color_temp_kelvin: 5000, brightness_pct: 100 }); }

  _kp(k) {
    if (k === 'del') this._code = this._code.slice(0, -1);
    else if (k === 'clr') this._code = '';
    else if (this._code.length < 8) this._code += k;
    this._msg = ''; this._sig = null; this._render();
  }

  async _disarm() {
    const code = this._code; this._code = '';
    if (!code) { this._msg = 'Enter the code first'; this._sig = null; this._render(); return; }
    try { await this._hass.callService('alarm_control_panel', 'alarm_disarm', { entity_id: E.alarm, code }); this._msg = 'Disarmed'; }
    catch (e) { this._msg = 'Wrong code'; }
    this._sig = null; this._render();
    setTimeout(() => { this._msg = ''; this._sig = null; this._render(); }, 3000);
  }

  _click(e) {
    if (this._slid && Date.now() - this._slid < 400) return;
    if (this._held && Date.now() - this._held < 700) { this._held = 0; return; }
    const el = e.composedPath().find((n) => n.dataset && n.dataset.tap);
    if (!el) return;
    const [kind, a, b] = el.dataset.tap.split('|');
    if (kind === 'nav') {
      this._setUi({ view: a === 'rooms' ? 'rooms' : a, cam: null, lpop: null });
      if (a === 'system') this._loadLog();
      if (a === 'power') this._loadPower();
      if (a === 'cameras') { this._camSeen = Date.now(); this._camPaused = false; }
    } else if (kind === 'room') this._setUi({ view: a, last: a, lpop: null });
    else if (kind === 'grp') {
      const keys = this._roomLights(a);
      if (b === 'off') this._call('homeassistant', 'turn_off', { entity_id: keys.flatMap((k) => DEV[k][0]) });
      else {
        const rest = keys.filter((k) => k !== 'cabinet').flatMap((k) => DEV[k][0]);
        if (rest.length) this._call('homeassistant', 'turn_on', { entity_id: rest });
        if (keys.includes('cabinet') && !this._on('cabinet')) this._cabinetOn();
      }
    }
    else if (kind === 'light') this._lightTap(a);
    else if (kind === 'tgl') this._toggle(a);
    else if (kind === 'lsel') this._setUi({ lsel: a });
    else if (kind === 'noop') return;
    else if (kind === 'lpclose') this._setUi({ lpop: null });
    else if (kind === 'bstep') { const cur = this._on(a) ? this._pct(a) : 0; const n = Math.max(1, Math.min(100, cur + Number(b))); this._call('light', 'turn_on', { entity_id: DEV[a][0][0], brightness_pct: n }); }
    else if (kind === 'lcol') { const [t, v] = b.split(':'); this._call('light', 'turn_on', t === 'ct' ? { entity_id: DEV[a][0][0], color_temp_kelvin: Number(v) } : { entity_id: DEV[a][0][0], hs_color: [Number(v), 100] }); }
    else if (kind === 'allon') this._call('script', 'turn_on', { entity_id: E.allOn });
    else if (kind === 'alloff') this._call('script', 'turn_on', { entity_id: E.allOff });
    else if (kind === 'bedtime') this._call('script', 'turn_on', { entity_id: E.bedtime });
    else if (kind === 'movie') this._call('script', 'turn_on', { entity_id: E.movie });
    else if (kind === 'garage') this._call('script', 'turn_on', { entity_id: E.garage });
    else if (kind === 'cpos') { const id = DEV[a][0][0]; this._call('cover', 'set_cover_position', { entity_id: id, position: Math.max(0, Math.min(100, this._pos(id) + Number(b))) }); }
    else if (kind === 'cset') this._call('cover', 'set_cover_position', { entity_id: DEV[a][0][0], position: Number(b) });
    else if (kind === 'cover') this._call('cover', b, { entity_id: DEV[a][0][0] });
    else if (kind === 'temp' || kind === 'num') {
      const cur = parseFloat(this._pend[a] ?? (kind === 'temp' ? this._at(a, 'temperature') : this._st(a))) || 20;
      const nv = Math.max(10, Math.min(28, Math.round((cur + parseFloat(b)) * 2) / 2));
      this._pend[a] = nv; this._sig = null; this._render();
      clearTimeout(this._tempT);
      this._tempT = setTimeout(() => {
        if (kind === 'temp') this._call('climate', 'set_temperature', { entity_id: a, temperature: nv });
        else this._call('input_number', 'set_value', { entity_id: a, value: nv });
        setTimeout(() => { delete this._pend[a]; this._sig = null; this._render(); }, 3000);
      }, 900);
    } else if (kind === 'cam') { this._camSeen = Date.now(); this._setUi({ cam: parseInt(a, 10) }); }
    else if (kind === 'camstep') { this._camSeen = Date.now(); this._setUi({ cam: (this._ui.cam + parseInt(a, 10) + CAMS.length) % CAMS.length }); }
    else if (kind === 'camclose') { this._camSeen = Date.now(); this._setUi({ cam: null }); }
    else if (kind === 'camwake') { this._camSeen = Date.now(); this._camPaused = false; this._sig = null; this._render(); }
    else if (kind === 'flt') this._setUi({ flt: a });
    else if (kind === 'kp') this._kp(a);
    else if (kind === 'arm') this._call('alarm_control_panel', 'alarm_arm_away', { entity_id: E.alarm });
    else if (kind === 'disarm') this._disarm();
    else if (kind === 'press') { this._call('button', 'press', { entity_id: a }); this._msg2 = b; this._sig = null; this._render(); }
  }

  // sliders (drag or tap) and long-press
  _sDown(e) {
    if (this._ui.view === 'cameras') this._camSeen = Date.now();
    const path = e.composedPath();
    const el = path.find((n) => n.dataset && (n.dataset.slideh || n.dataset.ct || n.dataset.hue || n.dataset.cv));
    if (!el) {
      const t = path.find((n) => n.dataset && (n.dataset.hold || n.dataset.holdact));
      if (t) {
        const x0 = e.clientX; const y0 = e.clientY;
        clearTimeout(this._holdT);
        this._holdMv = (ev) => { if (Math.abs(ev.clientX - x0) > 12 || Math.abs(ev.clientY - y0) > 12) clearTimeout(this._holdT); };
        this._holdT = setTimeout(() => {
          this._held = Date.now(); if (navigator.vibrate) try { navigator.vibrate(25); } catch (x) { /* ok */ }
          if (t.dataset.holdact) { const [, id] = t.dataset.holdact.split('|'); this._toggle(id); } else this._setUi({ lpop: t.dataset.hold });
        }, t.dataset.holdact ? 800 : 550);
      }
      return;
    }
    e.preventDefault();
    const kind = el.dataset.cv ? 'cv' : el.dataset.ct ? 'ct' : el.dataset.hue ? 'hue' : 'b';
    const k = (el.dataset.slideh || el.dataset.ct || el.dataset.hue || el.dataset.cv).split('|')[0];
    this._drag = { k, kind, el, r: el.getBoundingClientRect(), pct: 0 };
    try { el.setPointerCapture(e.pointerId); } catch (x) { /* ok */ }
    this._sMove(e);
  }

  _sMove(e) {
    if (this._holdMv) this._holdMv(e);
    const d = this._drag; if (!d) return;
    if (d.kind === 'cv') {
      d.pct = Math.max(0, Math.min(100, Math.round(((d.r.bottom - e.clientY) / d.r.height) * 100)));
      const ts = d.el.querySelectorAll('.col i'); ts.forEach((t, i) => t.classList.toggle('lit', Math.round((1 - i / (ts.length - 1)) * 100) <= 100 - d.pct));
      const kn = d.el.querySelector('.kn'); if (kn) kn.style.top = `${100 - d.pct}%`;
      return;
    }
    d.pct = Math.max(0, Math.min(100, Math.round(((e.clientX - d.r.left) / d.r.width) * 100)));
    if (d.kind === 'b') { const ts = d.el.querySelectorAll('.row i'); ts.forEach((t, i) => t.classList.toggle('lit', Math.round((i / (ts.length - 1)) * 100) <= d.pct)); }
    let kn = d.el.querySelector('.kn'); if (!kn) { kn = document.createElement('span'); kn.className = 'kn'; d.el.appendChild(kn); }
    kn.style.left = `${d.pct}%`;
    if (d.kind === 'hue') kn.style.background = `hsl(${Math.round(d.pct * 3.6)},100%,50%)`;
  }

  _sUp() {
    clearTimeout(this._holdT); this._holdMv = null;
    const d = this._drag; if (!d) return;
    this._drag = null; this._slid = Date.now();
    const id = DEV[d.k][0][0];
    if (d.kind === 'cv') this._call('cover', 'set_cover_position', { entity_id: id, position: d.pct });
    else if (d.kind === 'ct') { const [, mn, mx] = d.el.dataset.ct.split('|').map(Number); this._call('light', 'turn_on', { entity_id: id, color_temp_kelvin: Math.round(mn + ((mx - mn) * d.pct) / 100) }); }
    else if (d.kind === 'hue') this._call('light', 'turn_on', { entity_id: id, hs_color: [Math.round(d.pct * 3.6) % 360, 100] });
    else if (d.pct <= 2) this._call('light', 'turn_off', { entity_id: id });
    else this._call('light', 'turn_on', { entity_id: id, brightness_pct: d.pct });
    this._sig = null;
    setTimeout(() => this._render(), 50);
  }
}

if (!customElements.get('tragaki-v3-card')) customElements.define('tragaki-v3-card', TragakiV3Card);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'tragaki-v3-card', name: 'Tragaki tablet v3', description: 'Kalamaki-style tablet screen for Tragaki' });
console.info(`%c TRAGAKI-V3 %c ${V3} `, 'background:#AF634B;color:#fff;font-weight:700', 'background:#222;color:#fff');
