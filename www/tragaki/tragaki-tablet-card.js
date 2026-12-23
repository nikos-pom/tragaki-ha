/* Tragaki tablet card – ChrisPom
 * One card that draws the whole tablet screen: tab rail, top bar and page content.
 * Big icons, big white text, Roboto (built into Android, nothing to download).
 * Install: /homeassistant/www/tragaki/tragaki-tablet-card.js
 * Resource: /local/tragaki/tragaki-tablet-card.js?v=1  (JavaScript module)
 */
const TT_VERSION = '3.13.0';

const E = {
  kitchen: 'switch.switch_kitchen_left',
  living: 'switch.switch_livingroom_up',
  bedroom: 'light.tragaki_bedroom_fan',
  bedroomTop: 'switch.tragaki_bedroom_fan_background_light',
  closet: 'switch.bedroom_switch_up',
  printPlug: 'switch.workshop_plug_3d_printer',
  printStatus: 'sensor.workshop_chris_pom_3d_printer_print_status',
  printProgress: 'sensor.workshop_chris_pom_3d_printer_print_progress',
  printRemain: 'sensor.workshop_chris_pom_3d_printer_remaining_time',
  cabinet: 'light.home_kitchen_light',
  desk: 'light.home_desk_light',
  pc: 'light.pc_back_light',
  bath: 'switch.bathroom_light',
  hall: 'switch.hallway_light',
  tv: 'light.home_tv_light',
  heatingSys: 'input_boolean.heating_system',
  climate: 'climate.heating',
  burner: 'binary_sensor.burner_running',
  hotWater: 'input_boolean.hot_water',
  curtain: 'cover.kitchen_curtain',
  shutters: 'cover.bedroom_shutters',
  alarm: 'alarm_control_panel.tragaki_alarm',
  temp: 'sensor.w100_living_room_temperature',
  hum: 'sensor.w100_living_room_humidity',
  weather: 'weather.forecast_home',
  forecast: 'sensor.weather_daily_forecast',
  sun: 'sun.sun',
  mainDoor: 'binary_sensor.main_door_sensor_contact',
  backDoor: 'binary_sensor.back_door_sensor_contact',
  middleDoor: 'binary_sensor.middle_door_contact',
  zigbee: 'binary_sensor.zigbee_network_healthy',
  entrance: 'switch.switch_kitchen_right',
  outdoor: 'light.tragaki_outdoor_lights',
  dreamview: 'switch.home_tv_light_dreamview',
  comfort: 'input_number.heating_comfort_temp',
  night: 'input_number.heating_night_temp',
  nightStart: 'input_datetime.heating_night_start',
  nightEnd: 'input_datetime.heating_night_end',
  nightPeriod: 'binary_sensor.heating_night_period',
  awayOff: 'input_boolean.heating_auto_off_away',
  burnHeat: 'sensor.burner_heating_time_today',
  burnWater: 'sensor.burner_hot_water_time_today',
  oil: 'sensor.burner_oil_today',
  motion: 'binary_sensor.kitchen_motion_sensor_occupancy',
  z2m: 'binary_sensor.zigbee2mqtt_bridge_connection_state',
  internet: 'binary_sensor.slzb_mr3u_internet',
  slzbTemp: 'sensor.slzb_mr3u_zigbee_chip_temp_2',
  cpuTemp: 'sensor.system_monitor_processor_temperature',
  cpu: 'sensor.system_monitor_processor_use',
  ram: 'sensor.system_monitor_memory_use',
  rack: 'sensor.rack_rack_power_switch_power',
  zbLast: 'sensor.zigbee_minutes_since_last_message',
  tabletBat: 'sensor.kitchen_tablet_dashboard_battery',
  tabletRestart: 'button.kitchen_tablet_dashboard_restart_browser',
  boilerTemp: 'sensor.boiler_relay_device_temperature',
  totalPower: 'sensor.tragaki_total_power',
  homePower: 'sensor.kitchen_tragaki_power_meter_power',
  acPower: 'sensor.kitchen_pc_daikin_power_meter_power',
  costToday: 'sensor.tragaki_cost_today',
  costMonth: 'sensor.tragaki_cost_this_month',
  energyToday: 'sensor.tragaki_energy_today',
  energyMonth: 'sensor.tragaki_energy_this_month',
  rackToday: 'sensor.rack_energy_today',
  rackCost: 'sensor.rack_cost_today',
  scene: 'sensor.energy_scene',
  garage: 'script.garage_press',
  winLiving: 'binary_sensor.sensor_living_room_window_contact',
  winBath: 'binary_sensor.sensor_bathroom_window_contact',
  winBedroom: 'binary_sensor.sensor_bedroom_window_contact',
};
const BATTERIES = [
  ['sensor.kitchen_motion_sensor_battery', 'Kitchen motion'], ['sensor.main_door_sensor_battery', 'Main door'],
  ['sensor.back_door_sensor_battery', 'Back door'], ['sensor.middle_door_battery', 'Middle door'], ['sensor.sensor_bathroom_window_battery', 'Bathroom window'], ['sensor.kitchen_curtain_battery', 'Curtain'],
  ['sensor.w100_living_room_battery', 'W100 thermostat'], ['sensor.wireless_switch_livingroom_battery', 'Living room switch'],
  ['sensor.zw_thermometer_battery', 'ZW thermometer'],
];
const SCENE_V = 3;
const CAMS = [
  { id: 'camera.patio_main_door_high_resolution_channel', name: 'Main door', person: 'binary_sensor.patio_main_door_person_detected', motion: 'binary_sensor.patio_main_door_motion' },
  { id: 'camera.garage_dromos_high_resolution_channel', name: 'Road', person: 'binary_sensor.garage_dromos_person_detected', motion: 'binary_sensor.garage_dromos_motion' },
  { id: 'camera.back_yard_back_door_high_resolution_channel', name: 'Back yard', person: null, motion: 'binary_sensor.back_yard_back_door_motion' },
  { id: 'camera.workshop_workshop_high_resolution_channel', name: 'Workshop', person: null, motion: 'binary_sensor.workshop_workshop_motion' },
];
const CAM_IDLE_MS = 180000;   // stop refreshing after 3 min without a touch

const WX_ICON = {
  'clear-night': 'weather-night', cloudy: 'weather-cloudy', exceptional: 'alert-circle-outline',
  fog: 'weather-fog', hail: 'weather-hail', lightning: 'weather-lightning',
  'lightning-rainy': 'weather-lightning-rainy', partlycloudy: 'weather-partly-cloudy',
  pouring: 'weather-pouring', rainy: 'weather-rainy', snowy: 'weather-snowy',
  'snowy-rainy': 'weather-snowy-rainy', sunny: 'weather-sunny', windy: 'weather-windy',
  'windy-variant': 'weather-windy-variant',
};
const WX_NAME = {
  'clear-night': 'Clear', cloudy: 'Cloudy', exceptional: 'Warning', fog: 'Fog', hail: 'Hail',
  lightning: 'Lightning', 'lightning-rainy': 'Storm', partlycloudy: 'Partly cloudy',
  pouring: 'Pouring', rainy: 'Rainy', snowy: 'Snow', 'snowy-rainy': 'Sleet', sunny: 'Sunny',
  windy: 'Windy', 'windy-variant': 'Windy',
};
const ALARM_NAME = {
  disarmed: 'Disarmed', armed_away: 'Armed', armed_home: 'Armed home', armed_night: 'Armed night',
  arming: 'Arming…', pending: 'Entry delay!', triggered: 'TRIGGERED', unavailable: 'Unavailable',
};

const TABS = [
  ['home', 'mdi:home', 'Home'],
  ['lights', 'mdi:lightbulb-group', 'Lights'],
  ['alarm', 'mdi:shield-home', 'Alarm'],
  ['climate', 'mdi:thermostat', 'Climate'],
  ['cameras', 'mdi:cctv', 'Cameras'],
  ['weather', 'mdi:weather-partly-cloudy', 'Weather'],
  ['energy', 'mdi:lightning-bolt', 'Energy'],
  ['system', 'mdi:server', 'System'],
];

// events shown in "Recently at home"
const LOG = {
  [E.kitchen]: ['Kitchen light'], [E.closet]: ['Closet light'], [E.bath]: ['Bathroom light'], [E.hall]: ['Hallway light'], [E.living]: ['Living room light'], [E.bedroom]: ['Bedroom light'],
  [E.cabinet]: ['Cabinet light'], [E.desk]: ['Desk light'], [E.pc]: ['PC light'], [E.tv]: ['TV backlight'],
  [E.hotWater]: ['Hot water'], [E.heatingSys]: ['Heating'], [E.alarm]: ['Alarm'],
  [E.mainDoor]: ['Main door'], [E.backDoor]: ['Back door'], [E.middleDoor]: ['Middle door'],
  [E.winLiving]: ['Living room window'], [E.winBath]: ['Bathroom window'], [E.winBedroom]: ['Bedroom window'],
  [E.curtain]: ['Curtain'], [E.shutters]: ['Bedroom window'], 
};

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const hhmm = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

// Patch the live DOM to match new HTML instead of replacing it, so icons, images
// and touch targets are kept and only what really changed is repainted.
function morph(target, html) {
  if (!target) return;
  const t = document.createElement('template');
  t.innerHTML = html;
  morphKids(target, t.content);
}
function morphKids(p, np) {
  const oc = Array.from(p.childNodes), nc = Array.from(np.childNodes);
  for (let i = 0; i < nc.length; i++) {
    const o = oc[i], n = nc[i];
    if (!o) { p.appendChild(n); continue; }
    if (o.nodeType !== n.nodeType || (o.nodeType === 1 && o.tagName !== n.tagName)) { p.replaceChild(n, o); continue; }
    if (o.nodeType !== 1) { if (o.nodeValue !== n.nodeValue) o.nodeValue = n.nodeValue; continue; }
    morphAttrs(o, n);
    if (o.id === 'log' || o.tagName === 'HA-ICON') continue;
    morphKids(o, n);
  }
  for (let i = oc.length - 1; i >= nc.length; i--) p.removeChild(oc[i]);
}
function morphAttrs(o, n) {
  for (const a of Array.from(o.attributes)) if (!n.hasAttribute(a.name)) o.removeAttribute(a.name);
  for (const a of Array.from(n.attributes)) {
    const cur = o.getAttribute(a.name);
    if (cur === a.value) continue;
    // camera snapshots: keep the refreshed ?t= version of the same picture
    if (a.name === 'src' && o.tagName === 'IMG' && cur && cur.split('?')[0] === a.value.split('?')[0]) continue;
    o.setAttribute(a.name, a.value);
  }
}

class TragakiTabletCard extends HTMLElement {
  setConfig(config) {
    this._config = Object.assign({ page: 'home', base: '/tablet-v2', nav: {}, layout: 'auto' }, config || {});
    if (!this.shadowRoot) {
      this.attachShadow({ mode: 'open' });
      this.shadowRoot.addEventListener('pointerdown', (e) => this._down(e));
      this.shadowRoot.addEventListener('pointerup', (e) => this._up(e));
      this.shadowRoot.addEventListener('pointercancel', () => this._cancel());
      this.shadowRoot.addEventListener('pointermove', (e) => this._move(e));
      this.shadowRoot.addEventListener('scroll', () => { this._scrollT = Date.now(); }, true);
      this.shadowRoot.addEventListener('touchstart', () => { this._touching = true; this._touchStart = Date.now(); }, { passive: true, capture: true });
      this.shadowRoot.addEventListener('touchend', () => { if ((this._scrollT || 0) > (this._touchStart || 0)) this._scrollT = Date.now(); this._touching = false; }, { passive: true, capture: true });
      this.shadowRoot.addEventListener('touchcancel', () => { this._touching = false; }, { passive: true, capture: true });
      this.shadowRoot.addEventListener('contextmenu', (e) => e.preventDefault());
    }
    this._sig = null;
  }

  set hass(hass) {
    this._hass = hass;
    if (this._config.page === 'weather' && !this._hourUnsub) this._subHourly();
    if (this._drag) return;
    const scrolledNow = this._touching && (this._scrollT || 0) > (this._touchStart || 0);
    const busy = scrolledNow || Date.now() - (this._scrollT || 0) < 1200;
    if (busy) {
      clearTimeout(this._deferT);
      this._deferT = setTimeout(() => { if (this._hass) this.hass = this._hass; }, 1300);
      return;
    }
    const sig = this._signature();
    if (sig !== this._sig) {
      const logChanged = this._logSig !== this._logSignature();
      this._sig = sig;
      this._render();
      if (logChanged) this._loadLog();
    }
  }

  // Lite mode: the kitchen tablet (base /tablet…) skips the heavy animations.
  // Force with `lite: true|false` in the card config.
  _lite() {
    if (typeof this._config.lite === 'boolean') return this._config.lite;
    return String(this._config.base || '').startsWith('/tablet') && !this._m;
  }

  connectedCallback() {
    this._timer = setInterval(() => {
      const m = hhmm(new Date());
      if (m !== this._minute) { this._sig = null; if (this._hass) this.hass = this._hass; }
    }, 10000);
    this._logTimer = setInterval(() => this._loadLog(), 120000);
    this._camLast = Date.now();
    this._camTimer = setInterval(() => this._camTick(), 2000);
    requestAnimationFrame(() => this._fitHeight());
    if (this._config.page === 'weather') this._subHourly();
    this._resize = () => { if (this._isMobile() !== this._m) { this._sig = null; if (this._hass) this.hass = this._hass; } this._fitHeight(); };
    window.addEventListener('resize', this._resize);
  }

  async _subHourly() {
    if (this._hourUnsub || this._hourBusy || !this._hass?.connection) return;
    this._hourBusy = true;
    try {
      this._hourUnsub = await this._hass.connection.subscribeMessage((msg) => {
        this._fcH = msg.forecast || [];
        if (this._config.page === 'weather') { this._sig = null; this.hass = this._hass; }
      }, { type: 'weather/subscribe_forecast', forecast_type: 'hourly', entity_id: E.weather });
    } catch (e) { this._hourUnsub = null; }
    this._hourBusy = false;
  }
  _unsubHourly() { if (this._hourUnsub) { try { this._hourUnsub(); } catch (e) { /* ignore */ } this._hourUnsub = null; } }

  disconnectedCallback() {
    this._unsubHourly();
    clearInterval(this._timer); clearInterval(this._logTimer); clearInterval(this._camTimer);
    window.removeEventListener('resize', this._resize);
  }

  getCardSize() { return 12; }
  getGridOptions() { return { columns: 'full', rows: 'auto' }; }

  // ---------- helpers ----------
  _s(id) { return this._hass?.states?.[id]; }
  _st(id) { return this._s(id)?.state; }
  _a(id, a) { return this._s(id)?.attributes?.[a]; }
  _on(id) { return this._st(id) === 'on'; }
  _num(id, d = 0) { const v = parseFloat(this._st(id)); return isNaN(v) ? null : v.toFixed(d); }

  _signature() {
    const ids = Object.values(E).concat(BATTERIES.map((b) => b[0]), ['input_boolean.movie_mode_active'])
      .concat(CAMS.flatMap((c) => [c.person, c.motion]).filter(Boolean));
    return hhmm(new Date()) + '|' + ids.map((id) => {
      const s = this._s(id);
      if (!s) return '-';
      const a = s.attributes || {};
      return [s.state, a.brightness, a.current_position, a.temperature, a.current_temperature,
        a.hvac_action, a.next_rising, a.next_setting, a.color_temp_kelvin, a.last_triggered,
        id === E.forecast ? JSON.stringify(a.forecast || []).length : ''].join(',');
    }).join('|');
  }
  _logSignature() { return Object.keys(LOG).map((id) => this._s(id)?.last_changed).join('|'); }

  _fitHeight() {
    const card = this.shadowRoot?.querySelector('.tt');
    if (!card) return;
    const top = Math.max(0, this.getBoundingClientRect().top + window.scrollY);
    card.style.height = `${Math.max(560, window.innerHeight - top)}px`;
  }

  // ---------- recent events ----------
  async _loadLog() {
    if (!this._hass || this._loadingLog) return;
    this._logSig = this._logSignature();
    this._loadingLog = true;
    try {
      const start = new Date(Date.now() - 48 * 3600 * 1000).toISOString();
      const res = await this._hass.callWS({ type: 'logbook/get_events', start_time: start, entity_ids: Object.keys(LOG) });
      const items = [];
      const last = {};
      const evs = (res || []).filter((ev) => ev.entity_id && ev.state !== undefined).sort((a, b) => (a.when || 0) - (b.when || 0));
      for (const ev of evs) {
        const prev = last[ev.entity_id];
        last[ev.entity_id] = ev.state;
        // skip restart noise: coming back from unavailable/unknown, or no real change
        if (prev === 'unavailable' || prev === 'unknown' || prev === ev.state) continue;
        const txt = this._logText(ev.entity_id, ev.state);
        if (!txt) continue;
        items.push({ when: new Date((ev.when || 0) * 1000), txt });
      }
      items.sort((a, b) => b.when - a.when);
      const out = [];
      for (const it of items) {
        if (out.length && out[out.length - 1].txt === it.txt) continue;
        out.push(it);
        if (out.length >= 3) break;
      }
      this._log = out;
      this._renderLog();
    } catch (e) {
      this._log = [];
      this._renderLog();
    } finally {
      this._loadingLog = false;
    }
  }

  _logText(id, state) {
    const n = LOG[id]?.[0];
    if (!n || state === undefined) return null;
    if (id === E.alarm) return ALARM_NAME[state] ? `Alarm ${ALARM_NAME[state].toLowerCase()}` : null;
    if (id === E.mainDoor || id === E.backDoor || id === E.middleDoor || id === E.winLiving || id === E.winBath || id === E.winBedroom) return state === 'on' ? `${n} opened` : state === 'off' ? `${n} closed` : null;
    if (id === E.curtain || id === E.shutters) return state === 'open' ? `${n} opened` : state === 'closed' ? `${n} closed` : null;
    if (state === 'on') return `${n} on`;
    if (state === 'off') return `${n} off`;
    return null;
  }

  _renderLog() {
    const box = this.shadowRoot?.querySelector('#log');
    if (!box) return;
    const now = new Date();
    box.innerHTML = (this._log && this._log.length)
      ? this._log.map((e) => {
        const day = e.when.toDateString() === now.toDateString() ? '' : '<i>yday</i>';
        return `<div class="ev"><b>${hhmm(e.when)}${day}</b><span>${esc(e.txt)}</span></div>`;
      }).join('')
      : '<div class="ev"><span class="dim">Nothing yet today</span></div>';
  }

  // ---------- tap / hold ----------
  _sliderVal(el, e) {
    const r = el.getBoundingClientRect();
    return Math.max(1, Math.min(100, Math.round(((e.clientX - r.left) / r.width) * 100)));
  }
  _move(e) {
    if (!this._drag) return;
    const v = this._sliderVal(this._drag.el, e);
    this._drag.v = v;
    this._drag.el.querySelector('.fill').style.width = v + '%';
    this._drag.el.querySelector('.val').textContent = v + '%';
  }
  _down(e) {
    this._camLast = Date.now();
    const sl = e.composedPath().find((n) => n.classList && n.classList.contains('slider'));
    if (sl) {
      e.preventDefault();
      try { sl.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
      this._drag = { el: sl, id: sl.dataset.slider, v: null };
      this._move(e);
      return;
    }
    const el = e.composedPath().find((n) => n.dataset && (n.dataset.tap || n.dataset.hold));
    if (!el) return;
    this._press = { el, t: Date.now(), held: false };
    el.classList.add('pressed');
    clearTimeout(this._holdT);
    if (el.dataset.hold) {
      this._holdT = setTimeout(() => {
        if (!this._press) return;
        this._press.held = true;
        el.classList.remove('pressed');
        this._run(el.dataset.hold);
      }, 550);
    }
  }
  _up() {
    if (this._drag) {
      const d = this._drag; this._drag = null;
      if (d.v) this._hass.callService('light', 'turn_on', { entity_id: d.id, brightness_pct: d.v });
      return;
    }
    clearTimeout(this._holdT);
    const p = this._press; this._press = null;
    if (!p) return;
    p.el.classList.remove('pressed');
    if (!p.held && p.el.dataset.tap) this._run(p.el.dataset.tap);
  }
  _cancel() {
    this._drag = null;
    clearTimeout(this._holdT);
    if (this._press) this._press.el.classList.remove('pressed');
    this._press = null;
  }

  _run(cmd) {
    const [kind, a, b] = cmd.split('|');
    const h = this._hass;
    if (kind === 'toggle') h.callService('homeassistant', 'toggle', { entity_id: a });
    else if (kind === 'service') { const [d, s] = a.split('.'); h.callService(d, s, b ? { entity_id: b } : {}); }
    else if (kind === 'more') this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: a } }));
    else if (kind === 'nav') this._navigate(a);
    else if (kind === 'light') h.callService('light', 'turn_on', Object.assign({ entity_id: a }, JSON.parse(b)));
    else if (kind === 'press') h.callService('button', 'press', { entity_id: a });
    else if (kind === 'num') this._step(a, parseFloat(b));
    else if (kind === 'temp') this._stepTemp(parseFloat(a));
    else if (kind === 'key') this._key(a);
    else if (kind === 'cam') { this._camFull = a === 'close' ? null : parseInt(a, 10); this._sig = null; this.hass = this._hass; }
    else if (kind === 'camresume') { this._camLast = Date.now(); this._camPaused = false; this._sig = null; this.hass = this._hass; }
    else if (kind === 'arm') h.callService('alarm_control_panel', 'alarm_arm_away', { entity_id: E.alarm });
    else if (kind === 'disarm') this._disarm();
    else if (kind === 'url') { history.pushState(null, '', a); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); }
  }

  _step(id, delta) {
    const a = this._s(id)?.attributes || {};
    this._pend = this._pend || {};
    const cur = this._pend[id] ?? parseFloat(this._st(id));
    if (isNaN(cur)) return;
    const v = Math.min(a.max ?? 99, Math.max(a.min ?? 0, Math.round((cur + delta) * 10) / 10));
    this._pend[id] = v;
    clearTimeout(this._pendT);
    this._pendT = setTimeout(() => { this._pend = {}; }, 4000);
    this._hass.callService('input_number', 'set_value', { entity_id: id, value: v });
    this._sig = null; this.hass = this._hass;
  }
  _stepTemp(delta) {
    this._pend = this._pend || {};
    const cur = this._pend[E.climate] ?? parseFloat(this._a(E.climate, 'temperature'));
    if (isNaN(cur)) return;
    const v = Math.min(this._a(E.climate, 'max_temp') ?? 30, Math.max(this._a(E.climate, 'min_temp') ?? 7, Math.round((cur + delta) * 10) / 10));
    this._pend[E.climate] = v;
    clearTimeout(this._pendT);
    this._pendT = setTimeout(() => { this._pend = {}; }, 4000);
    this._hass.callService('climate', 'set_temperature', { entity_id: E.climate, temperature: v });
    this._sig = null; this.hass = this._hass;
  }
  _key(k) {
    this._code = this._code || '';
    if (k === 'del') this._code = this._code.slice(0, -1);
    else if (k === 'clr') this._code = '';
    else if (this._code.length < 8) this._code += k;
    this._msg = '';
    const d = this.shadowRoot.querySelector('#disp');
    if (d) d.innerHTML = this._dispHtml();
  }
  async _disarm() {
    const code = this._code || '';
    this._code = '';
    try {
      await this._hass.callService('alarm_control_panel', 'alarm_disarm', { entity_id: E.alarm, code });
      this._msg = '';
    } catch (e) {
      this._msg = code ? 'Wrong code' : 'Enter code first';
    }
    const d = this.shadowRoot.querySelector('#disp');
    if (d) d.innerHTML = this._dispHtml();
  }
  _dispHtml() {
    if (this._msg) return `<span class="err">${esc(this._msg)}</span>`;
    const n = (this._code || '').length;
    return n ? `<span class="dots">${'●'.repeat(n)}</span>` : '<span class="hint">Enter code to disarm</span>';
  }

  _navigate(page) {
    const internal = ['weather'];
    if (internal.includes(page) || (this._config.page !== page && location.pathname === `${this._config.base}/${page}`)) {
      this._config = Object.assign({}, this._config, { page });
      this._sig = null; this._skel = null; if (this._hass) this.hass = this._hass;
      if (page === 'weather') this._subHourly(); else this._unsubHourly();
      return;
    }
    const path = this._config.nav[page] || `${this._config.base}/${page}`;
    if (location.pathname === path) return;
    history.pushState(null, '', path);
    window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
  }

  // ---------- pieces ----------
  _rail() {
    return TABS.map(([p, icon, label]) =>
      `<div class="tab ${p === this._config.page ? 'act' : ''}" data-tap="nav|${p}"><ha-icon icon="${icon}"></ha-icon><span>${label}</span></div>`).join('');
  }

  _problems() {
    const p = [];
    if (this._st(E.alarm) === 'triggered') p.push('ALARM!');
    if (this._st(E.alarm) === 'pending') p.push('Disarm now');
    if (this._on(E.mainDoor)) p.push('Door open');
    if (this._on(E.backDoor)) p.push('Back door open');
    if (this._on(E.middleDoor)) p.push('Middle door open');
    if (this._on(E.winLiving)) p.push('Window open');
    if (this._on(E.winBath)) p.push('Bathroom window');
    if (this._on(E.winBedroom)) p.push('Bedroom window');
    if (this._st(E.zigbee) === 'off') p.push('Zigbee down');
    return p;
  }

  _top() {
    const now = new Date();
    this._minute = hhmm(now);
    const date = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    const w = this._st(E.weather) || 'cloudy';
    const t = this._a(E.weather, 'temperature');
    const today = now.toDateString();
    const fc = (this._a(E.forecast, 'forecast') || [])
      .filter((f) => new Date(f.datetime).toDateString() !== today && new Date(f.datetime) > now - 864e5)
      .slice(0, 3);
    const days = fc.map((f) => {
      const d = new Date(f.datetime).toLocaleDateString('en-GB', { weekday: 'short' });
      const lo = f.templow !== undefined ? `<i>${Math.round(f.templow)}°</i>` : '';
      return `<div class="day"><b>${d}</b><ha-icon icon="mdi:${WX_ICON[f.condition] || 'weather-cloudy'}"></ha-icon><span>${Math.round(f.temperature)}°${lo}</span></div>`;
    }).join('');
    const rise = this._a(E.sun, 'next_rising'), set = this._a(E.sun, 'next_setting');
    const probs = this._problems();
    const pill = probs.length
      ? `<div class="pill bad" data-tap="nav|alarm"><ha-icon icon="mdi:alert-circle"></ha-icon><span>${esc(probs[0])}</span></div>`
      : `<div class="pill ok"><ha-icon icon="mdi:check-circle"></ha-icon><span>All OK</span></div>`;
    return `
      <div class="time"><b>${hhmm(now)}</b><span>${date}</span></div><div class="sep"></div>
      <div class="now" data-hold="more|${E.weather}"><ha-icon icon="mdi:${WX_ICON[w] || 'weather-cloudy'}"></ha-icon>
        <div><b>${t !== undefined ? Math.round(t) + '°' : '–'}</b><span>${WX_NAME[w] || w}</span></div></div>
      <div class="days">${days}</div><div class="sep"></div>
      <div class="sun">
        <div><ha-icon class="up" icon="mdi:weather-sunset-up"></ha-icon><b>${rise ? hhmm(new Date(rise)) : '–'}</b></div>
        <div><ha-icon class="down" icon="mdi:weather-sunset-down"></ha-icon><b>${set ? hhmm(new Date(set)) : '–'}</b></div>
      </div>
      ${pill}`;
  }

  _phead(page) {
    const now = new Date(); this._minute = hhmm(now);
    const tab = TABS.find((t) => t[0] === page) || [page, 'mdi:home', page];
    const lightsOn = [E.kitchen, E.living, E.bedroom, E.cabinet, E.desk, E.pc, E.tv, E.entrance, E.outdoor, E.closet, E.bath, E.hall].filter((id) => this._on(id)).length;
    const al = this._st(E.alarm) || 'unavailable';
    const num = (id, d) => this._num(id, d);
    const probs = this._problems();
    const sysIssues = [this._st(E.z2m) === 'off', this._st(E.internet) === 'off', parseFloat(this._st(E.zbLast)) >= 60, this._st(E.boilerTemp) === 'unavailable'].filter(Boolean).length;
    const sub = {
      lights: lightsOn ? `${lightsOn} light${lightsOn > 1 ? 's' : ''} on` : 'All lights off',
      alarm: `${ALARM_NAME[al] || al}${probs.length ? ' · ' + probs[0] : ''}`,
      climate: `${num(E.temp, 1) ?? '–'}° inside · ${this._on(E.burner) ? 'burner on' : this._on(E.heatingSys) ? 'heating on' : 'heating off'}`,
      cameras: '4 cameras · picture only',
      energy: `${num(E.totalPower, 0) ?? '–'} W now · €${num(E.costToday, 2) ?? '–'} today`,
      system: sysIssues ? `${sysIssues} problem${sysIssues > 1 ? 's' : ''}` : 'All systems running',
    }[page] || '';
    const w = this._st(E.weather) || 'cloudy';
    const wt = this._a(E.weather, 'temperature');
    const status = probs.length
      ? `<span class="chip bad" data-tap="nav|alarm"><ha-icon icon="mdi:alert-circle"></ha-icon>${esc(probs[0])}</span>`
      : `<span class="chip okc" data-tap="nav|alarm"><ha-icon icon="mdi:check-circle"></ha-icon>All OK</span>`;
    return `<div class="ph-ico"><ha-icon icon="${tab[1]}"></ha-icon></div>
      <div class="ph-t"><b>${esc(tab[2])}</b><span>${esc(sub)}</span></div>
      <div class="ph-r">${status}
        <span class="chip" data-tap="nav|weather"><ha-icon icon="mdi:${WX_ICON[w] || 'weather-cloudy'}"></ha-icon><b>${wt !== undefined ? Math.round(wt) + '°' : '–'}</b></span>
        <span class="ph-clock">${hhmm(now)}</span></div>`;
  }

  _tile({ pos, icon, name, state, cls = '', tap = '', hold = '' }) {
    const [r, c] = pos.split('/');
    return `<div class="tile ${cls}" style="grid-row:${r};grid-column:${c}" ${tap ? `data-tap="${tap}"` : ''} ${hold ? `data-hold="${hold}"` : ''}>
      <div class="ico"><ha-icon icon="${icon}"></ha-icon></div>
      <div class="nm">${esc(name)}</div><div class="st">${esc(state)}</div></div>`;
  }

  _lightState(id) {
    const s = this._s(id);
    if (!s || s.state === 'unavailable') return 'Unavailable';
    if (s.state !== 'on') return 'Off';
    const a = s.attributes || {};
    if (a.brightness === undefined || a.brightness === null) return 'On';
    const pct = Math.round(a.brightness / 2.55);
    if (id === E.desk && pct <= 10 && a.color_mode !== 'color_temp') return 'Night light';
    if (a.color_mode === 'color_temp' && a.color_temp_kelvin) return `On · ${pct}% · ${a.color_temp_kelvin}K`;
    return `On · ${pct}%`;
  }

  _light(pos, id, name, icon, tap) {
    const on = id === E.bedroom ? (this._on(E.bedroom) || this._on(E.bedroomTop)) : this._on(id);
    const unav = this._st(id) === 'unavailable';
    return this._tile({ pos, icon, name, state: this._lightState(id) === 'Off' && on ? 'On' : this._lightState(id),
      cls: on ? 'on' : unav ? 'unav' : '', tap: tap || `toggle|${id}`, hold: `more|${id}` });
  }

  _coverState(id) {
    const st = this._st(id); const pos = this._a(id, 'current_position');
    if (st === 'opening') return 'Opening…';
    if (st === 'closing') return 'Closing…';
    if (st === 'unavailable' || st === undefined) return 'Unavailable';
    if (st === 'closed' || pos === 0) return 'Closed';
    if (pos === 100) return 'Open';
    return pos !== undefined ? `Open ${pos}%` : 'Open';
  }

  _cover(pos, id, name, icon, horizontal) {
    const [r, c] = pos.split('/');
    const btns = horizontal
      ? [['mdi:arrow-left', `service|cover.close_cover|${id}`], ['mdi:stop', `service|cover.stop_cover|${id}`], ['mdi:arrow-right', `service|cover.open_cover|${id}`]]
      : [['mdi:arrow-up', `service|cover.open_cover|${id}`], ['mdi:stop', `service|cover.stop_cover|${id}`], ['mdi:arrow-down', `service|cover.close_cover|${id}`]];
    const st = this._st(id);
    const moving = st === 'opening' || st === 'closing';
    const open = st === 'open' || (this._a(id, 'current_position') || 0) > 0;
    return `<div class="tile ctl ${open ? 'blue' : ''} ${moving ? 'moving' : ''}" style="grid-row:${r};grid-column:${c}">
      <div class="hd" data-hold="more|${id}" data-tap="more|${id}"><div class="ico"><ha-icon icon="${icon}"></ha-icon></div>
      <div><div class="nm">${esc(name)}</div><div class="st">${esc(this._coverState(id))}</div></div></div>
      <div class="btns">${btns.map(([i, t]) => `<div class="btn" data-tap="${t}"><ha-icon icon="${i}"></ha-icon></div>`).join('')}</div></div>`;
  }

  _garage(pos) {
    const [r, c] = pos.split('/');
    const running = this._st(E.garage) === 'on';
    const last = this._a(E.garage, 'last_triggered');
    const st = running ? 'Pressing…' : last ? `Last ${hhmm(new Date(last))}` : 'Like the remote';
    return `<div class="tile ctl ${running ? 'blue moving' : ''}" style="grid-row:${r};grid-column:${c}">
      <div class="hd"><div class="ico"><ha-icon icon="mdi:garage-variant"></ha-icon></div>
      <div><div class="nm">Garage</div><div class="st">${esc(st)}</div></div></div>
      <div class="btns"><div class="btn gbtn" data-tap="service|script.turn_on|${E.garage}"><ha-icon icon="mdi:gesture-tap-button"></ha-icon><span>Press</span></div></div></div>`;
  }

  _workCard() {
    // Garage
    const gRun = this._st(E.garage) === 'on';
    const gLast = this._a(E.garage, 'last_triggered');
    const gSt = gRun ? 'Pressing…' : gLast ? `Last ${hhmm(new Date(gLast))}` : 'Like the remote';
    // 3D printer
    const plug = this._on(E.printPlug);
    const ps = this._st(E.printStatus);
    const pct = this._num(E.printProgress, 0);
    const rem = parseFloat(this._st(E.printRemain));
    const remTxt = isNaN(rem) || rem <= 0 ? '' : rem >= 1 ? ` · ${Math.floor(rem)}h${String(Math.round((rem % 1) * 60)).padStart(2, '0')}` : ` · ${Math.round(rem * 60)}m`;
    const printing = ['running', 'prepare', 'pause'].includes(ps);
    const pSt = !plug ? 'Off' : !this._s(E.printStatus) || ps === 'unavailable' ? 'Starting…'
      : printing ? `${ps === 'pause' ? 'Paused' : 'Printing'} ${pct ?? 0}%${remTxt}` : ps === 'finish' ? 'Finished' : ps === 'failed' ? 'Failed' : 'Idle';
    const prog = printing ? `<div class="pbar"><i style="width:${pct ?? 0}%"></i></div>` : '';
    return `<div class="card lcard ccard wide" style="grid-row:3;grid-column:4/6">
      <div class="lhead"><h3><ha-icon icon="mdi:hammer-wrench"></ha-icon>Garage & workshop</h3></div>
      <div class="lgrid hgrid">
        <div class="cmini ${gRun ? 'blue moving' : ''}">
          <div class="ch" data-hold="more|${E.garage}"><div class="ico"><ha-icon icon="mdi:garage-variant"></ha-icon></div>
            <div class="lt"><div class="nm">Garage</div><div class="st">${esc(gSt)}</div></div></div>
          <div class="cbtns"><div class="btn cb2" data-tap="service|script.turn_on|${E.garage}"><ha-icon icon="mdi:gesture-tap-button"></ha-icon>&nbsp;Press</div></div></div>
        <div class="cmini ${printing ? 'blue' : plug ? 'pon' : ''}">
          <div class="ch" data-tap="more|${E.printStatus}" data-hold="more|${E.printStatus}"><div class="ico"><ha-icon icon="mdi:printer-3d-nozzle"></ha-icon></div>
            <div class="lt"><div class="nm">3D printer</div><div class="st">${esc(pSt)}</div></div></div>
          ${prog}
          <div class="cbtns"><div class="btn cb2 ${plug ? 'pwr-on' : ''}" data-hold="toggle|${E.printPlug}"><ha-icon icon="mdi:power"></ha-icon>&nbsp;${plug ? 'On' : 'Off'}</div></div></div>
      </div></div>`;
  }

  _coverCard() {
    const mini = (id, name, icon, btns) => {
      const st = this._st(id);
      const moving = st === 'opening' || st === 'closing';
      const open = st === 'open' || (this._a(id, 'current_position') || 0) > 0;
      return `<div class="cmini ${open ? 'blue' : ''} ${moving ? 'moving' : ''}">
        <div class="ch" data-tap="more|${id}" data-hold="more|${id}"><div class="ico"><ha-icon icon="${icon}"></ha-icon></div>
          <div class="lt"><div class="nm">${esc(name)}</div><div class="st">${esc(this._coverState(id))}</div></div></div>
        <div class="cbtns">${btns.map(([lbl, svc, cls]) => `<div class="btn cb2 ${cls || ''}" data-tap="service|cover.${svc}|${id}">${lbl}</div>`).join('')}</div></div>`;
    };
    return `<div class="card lcard ccard wide" style="grid-row:2;grid-column:4/6">
      <div class="lhead"><h3><ha-icon icon="mdi:window-shutter-settings"></ha-icon>Curtain & shutters</h3></div>
      <div class="lgrid hgrid">
        ${mini(E.curtain, 'Curtain', 'mdi:curtains', [['Close', 'close_cover', 'txt'], ['<ha-icon icon="mdi:stop"></ha-icon>', 'stop_cover', 'stp'], ['Open', 'open_cover', 'txt']])}
        ${mini(E.shutters, 'Bedroom', 'mdi:window-shutter', [['Close', 'close_cover', 'txt'], ['<ha-icon icon="mdi:stop"></ha-icon>', 'stop_cover', 'stp'], ['Open', 'open_cover', 'txt']])}
      </div></div>`;
  }

  _heatCard(temp, target, sys, burner, pos = 'grid-row:1;grid-column:4/6', vert = false) {
    const hw = this._on(E.hotWater);
    const mini = (cls, tap, icon, name, st) => `<div class="lmini ${cls}" data-tap="${tap}" data-hold="nav|climate">
      <div class="ico"><ha-icon icon="${icon}"></ha-icon></div><div class="lt"><div class="nm">${name}</div><div class="st">${st}</div></div></div>`;
    const head = burner ? '<span class="burn"><ha-icon icon="mdi:fire"></ha-icon>Burner on</span>' : `<span>${temp ?? '–'}° inside</span>`;
    return `<div class="card lcard hcard wide ${vert ? 'vert' : ''}" style="${pos}">
      <div class="lhead"><h3><ha-icon icon="mdi:radiator"></ha-icon>Heating ${head}</h3></div>
      <div class="lgrid hgrid">
        ${mini(burner && !hw ? 'fire' : sys ? 'on' : '', `toggle|${E.heatingSys}`, 'mdi:fire', 'Heating', !sys ? `Off · ${temp ?? '–'}°` : burner && !hw ? `Burning · ${temp ?? '–'}°` : `${temp ?? '–'}° → ${target ?? '–'}°`)}
        ${mini(hw ? 'fire' : '', `toggle|${E.hotWater}`, 'mdi:water-boiler', 'Hot water', hw ? 'On' : 'Off')}
      </div></div>`;
  }

  _lightsCard() {
    const list = [
      [E.kitchen, 'Kitchen', 'mdi:ceiling-light'],
      [E.living, 'Living', 'mdi:lightbulb'],
      [E.bedroom, 'Bedroom', 'mdi:bed-king', 'service|script.turn_on|script.bedroom_light_toggle'],
      [E.cabinet, 'Cabinet', 'mdi:led-strip'],
      [E.desk, 'Desk', 'mdi:desk-lamp'],
      [E.tv, 'TV light', 'mdi:television-ambient-light'],
      [E.entrance, 'Entrance', 'mdi:outdoor-lamp'],
      [E.closet, 'Closet', 'mdi:wardrobe'],
      [E.bath, 'Bathroom', 'mdi:shower-head'],
      [E.hall, 'Hallway', 'mdi:ceiling-light-multiple'],
    ];
    let n = 0;
    const minis = list.map(([id, name, icon, tap]) => {
      const on = id === E.bedroom ? (this._on(E.bedroom) || this._on(E.bedroomTop)) : this._on(id);
      if (on) n++;
      const unav = !this._s(id) || this._st(id) === 'unavailable';
      let st = this._lightState(id);
      if (st === 'Off' && on) st = 'On';
      st = st.replace(/^On · /, '');
      return `<div class="lmini ${on ? 'on' : unav ? 'unav' : ''}" data-tap="${tap || `toggle|${id}`}" data-hold="more|${id}">
        <div class="ico"><ha-icon icon="${icon}"></ha-icon></div><div class="lt"><div class="nm">${esc(name)}</div><div class="st">${esc(unav ? 'Unavailable' : st)}</div></div></div>`;
    }).join('');
    return `<div class="card lcard wide" style="grid-row:1/3;grid-column:1/4">
      <div class="lhead"><h3><ha-icon icon="mdi:lightbulb-group"></ha-icon>Lights <span>${n ? `${n} on` : 'all off'}</span></h3>
        <div class="lbtn" data-tap="service|script.turn_on|script.all_lights_on"><ha-icon icon="mdi:lightbulb-on"></ha-icon>All on</div>
        <div class="lbtn" data-tap="service|script.turn_on|script.all_lights_off"><ha-icon icon="mdi:lightbulb-off"></ha-icon>All off</div></div>
      <div class="lgrid l5">${minis}</div></div>`;
  }

  _home() {
    const temp = this._num(E.temp, 1), hum = this._num(E.hum, 0);
    // heating
    const sys = this._on(E.heatingSys);
    const burner = this._on(E.burner);
    const target = this._a(E.climate, 'temperature');
    const heatState = !sys ? `Off · ${temp ?? '–'}°` : `${temp ?? '–'}° → ${target ?? '–'}°`;
    // alarm
    const al = this._st(E.alarm) || 'unavailable';
    const alCls = al === 'disarmed' ? 'safe' : al === 'triggered' || al === 'pending' ? 'alert' : al === 'unavailable' ? 'unav' : 'armed';
    const alIcon = al === 'disarmed' ? 'mdi:shield-check' : al === 'triggered' ? 'mdi:shield-alert' : al === 'unavailable' ? 'mdi:shield-off' : 'mdi:shield-lock';
    return `<div class="grid">
      ${this._lightsCard()}
      ${this._heatCard(temp, target, sys, burner)}
      ${this._coverCard()}
      ${this._tile({ pos: '3/1', icon: alIcon, name: 'Alarm', state: ALARM_NAME[al] || al, cls: alCls, tap: 'nav|alarm' })}
      ${this._workCard()}
      <div class="card recent wide" style="grid-row:3;grid-column:2/4"><h3><ha-icon icon="mdi:history"></ha-icon>Recently at home</h3><div id="log"></div></div>
    </div>`;
  }


  // ---------- generic tiles ----------
  _ago(id) {
    const lc = this._s(id)?.last_changed;
    const t = new Date(lc);
    if (!lc || isNaN(t)) return '';
    const m = Math.round((Date.now() - t) / 60000);
    if (m < 1) return 'just now';
    if (m < 60) return `${m} min ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h} h ago`;
    return `${Math.floor(h / 24)} d ago`;
  }
  _hm(id) {
    const v = parseFloat(this._st(id));
    if (isNaN(v)) return '–';
    const t = Math.round(v * 60);
    return `${Math.floor(t / 60)} h ${t % 60} m`;
  }
  _stat({ pos, icon, name, value, cls = '', tap = '', hold = '' }) {
    const [r, c] = pos.split('/');
    return `<div class="tile stat ${cls}" style="grid-row:${r};grid-column:${c}" ${tap ? `data-tap="${tap}"` : ''} ${hold ? `data-hold="${hold}"` : ''}>
      <div class="hd"><div class="ico"><ha-icon icon="${icon}"></ha-icon></div><div class="nm">${esc(name)}</div></div>
      <div class="big">${value}</div></div>`;
  }
  _stepper({ pos, icon, name, value, minus, plus, cls = '' }) {
    const [r, c] = pos.split('/');
    return `<div class="tile ctl ${cls}" style="grid-row:${r};grid-column:${c}">
      <div class="hd"><div class="ico"><ha-icon icon="${icon}"></ha-icon></div><div><div class="nm">${esc(name)}</div></div></div>
      <div class="btns"><div class="btn" data-tap="${minus}"><ha-icon icon="mdi:minus"></ha-icon></div>
      <div class="btnval">${value}</div><div class="btn" data-tap="${plus}"><ha-icon icon="mdi:plus"></ha-icon></div></div></div>`;
  }

  _gauge(target, cur, on) {
    const lo = 15, hi = 25, r = 74, c = 2 * Math.PI * r, arc = c * 0.75;
    const t = parseFloat(target), k = isNaN(t) ? 0 : Math.min(1, Math.max(0, (t - lo) / (hi - lo)));
    const ang = (135 + 270 * k) * Math.PI / 180;
    const kx = 90 + r * Math.cos(ang), ky = 90 + r * Math.sin(ang);
    const cc = parseFloat(cur), kc = isNaN(cc) ? null : Math.min(1, Math.max(0, (cc - lo) / (hi - lo)));
    const ac = kc === null ? null : (135 + 270 * kc) * Math.PI / 180;
    return `<div class="gauge ${on ? '' : 'off'}"><svg viewBox="0 0 180 180">
      <defs><linearGradient id="gg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#c4705a"/><stop offset="1" stop-color="#ffb08f"/></linearGradient></defs>
      <circle cx="90" cy="90" r="${r}" fill="none" stroke="#2c323c" stroke-width="12" stroke-linecap="round" stroke-dasharray="${arc} ${c}" transform="rotate(135 90 90)"/>
      <circle cx="90" cy="90" r="${r}" fill="none" stroke="url(#gg)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${arc * k} ${c}" transform="rotate(135 90 90)"/>
      ${ac === null ? '' : `<circle cx="${90 + r * Math.cos(ac)}" cy="${90 + r * Math.sin(ac)}" r="4" fill="#8cc8ff"/>`}
      <circle cx="${kx}" cy="${ky}" r="10" fill="#1a1e25" stroke="#f6ab8e" stroke-width="4"/>
    </svg><div class="gv"><b>${isNaN(t) ? '–' : t.toFixed(1) + '°'}</b><span>target</span></div></div>`;
  }

  // ---------- LIGHTS ----------
  _dimTile(id, name, icon, tap, extra) {
    const s = this._s(id); const unav = !s || s.state === 'unavailable';
    const on = id === E.bedroom ? (s?.state === 'on' || this._on(E.bedroomTop)) : s?.state === 'on';
    const pct = on && s.attributes.brightness ? Math.round(s.attributes.brightness / 2.55) : 0;
    return `<div class="tile dimm ${on ? 'on' : unav ? 'unav' : 'off'}">
      <div class="hd" data-tap="${tap || `toggle|${id}`}" data-hold="more|${id}"><div class="ico"><ha-icon icon="${icon}"></ha-icon></div>
      <div><div class="nm">${esc(name)}</div><div class="st">${unav ? 'Unavailable' : on ? 'On' : 'Off'}</div></div>
      ${extra ? `<div class="dvbtn ${this._on(extra) ? 'on' : ''}" data-tap="toggle|${extra}" data-hold="more|${extra}"><ha-icon icon="mdi:television-shimmer"></ha-icon><span>DreamView</span></div>` : ''}</div>
      ${on ? `<div class="slider" data-slider="${id}"><div class="fill" style="width:${pct}%"></div><span class="val">${pct}%</span></div>` : ''}</div>`;
  }
  _swTile(id, name, icon, tap) {
    const on = this._on(id); const unav = this._st(id) === 'unavailable' || !this._s(id);
    return `<div class="tile ${on ? 'on' : unav ? 'unav' : ''}" data-tap="${tap || `toggle|${id}`}" data-hold="more|${id}">
      <div class="ico"><ha-icon icon="${icon}"></ha-icon></div><div class="nm">${esc(name)}</div><div class="st">${unav ? 'Unavailable' : on ? 'On' : 'Off'}</div></div>`;
  }
  _group(title, cols, col, row, tiles) {
    return `<div class="grp wide" style="grid-row:${row};grid-column:${col}"><div class="gt">${title}</div>
      <div class="gi" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${tiles}</div></div>`;
  }
  _lights() {
    const act = (icon, label, cmd) => `<div class="qact" data-tap="${cmd}"><ha-icon icon="${icon}"></ha-icon><span>${label}</span></div>`;
    return `<div class="grid g6">
      ${this._group('Kitchen', 2, '1/3', 1, this._swTile(E.kitchen, 'Kitchen', 'mdi:ceiling-light') + this._dimTile(E.cabinet, 'Cabinet', 'mdi:led-strip'))}
      ${this._group('Bedroom', 2, '3/5', 1, this._dimTile(E.bedroom, 'Bedroom', 'mdi:ceiling-fan-light', 'service|script.turn_on|script.bedroom_light_toggle') + this._swTile(E.closet, 'Closet', 'mdi:wardrobe'))}
      ${this._group('Bathroom & hall', 2, '5/7', 1, this._swTile(E.bath, 'Bathroom', 'mdi:shower-head') + this._swTile(E.hall, 'Hallway', 'mdi:ceiling-light-multiple'))}
      ${this._group('Living room', 4, '1/5', 2, this._swTile(E.living, 'Living room', 'mdi:lightbulb') + this._dimTile(E.desk, 'Desk', 'mdi:desk-lamp') + this._dimTile(E.pc, 'PC', 'mdi:monitor-shimmer') + this._dimTile(E.tv, 'TV light', 'mdi:television-ambient-light', '', E.dreamview))}
      ${this._group('Outside', 2, '5/7', 2, this._swTile(E.entrance, 'Entrance', 'mdi:outdoor-lamp') + this._dimTile(E.outdoor, 'Pergola', 'mdi:string-lights'))}
      <div class="grp wide" style="grid-row:3;grid-column:1/7"><div class="gt">Quick actions</div><div class="acts">
        ${(() => { const n = [E.kitchen, E.living, E.bedroom, E.cabinet, E.desk, E.pc, E.tv, E.entrance, E.outdoor, E.closet, E.bath, E.hall].filter((id) => this._on(id)).length;
          return `<div class="qact alltog ${n ? 'on' : ''}" data-tap="service|script.turn_on|script.all_lights_${n ? 'off' : 'on'}">
            <ha-icon icon="mdi:${n ? 'lightbulb-group' : 'lightbulb-group-off'}"></ha-icon><span>${n ? 'All lights off' : 'All lights on'}</span>
            <i>${n ? `${n} on now` : 'everything is off'}</i></div>`; })()}
        ${act('mdi:bed-clock', 'Bedtime', 'service|script.turn_on|script.bedtime')}
        ${act('mdi:white-balance-sunny', 'Desk white', `light|${E.desk}|{"brightness_pct":100,"color_temp_kelvin":4000}`)}
        ${(() => { const mm = this._on('input_boolean.movie_mode_active');
          return `<div class="qact alltog ${mm ? 'on' : ''}" data-tap="service|script.turn_on|script.movie_mode_toggle">
            <ha-icon icon="mdi:movie-open"></ha-icon><span>Movie mode</span><i>${mm ? 'on · tap to restore' : 'off'}</i></div>`; })()}
      </div></div>
    </div>`;
  }

  // ---------- ALARM ----------
  _sensorCard(mot) {
    const item = (ids, name, kind, style = '') => {
      const list = [].concat(ids);
      const openId = list.find((x) => this._on(x));
      const id = openId || list[0];
      const on = !!openId;
      const icon = kind === 'door' ? (on ? 'mdi:door-open' : 'mdi:door-closed') : kind === 'win' ? (on ? 'mdi:window-open-variant' : 'mdi:window-closed-variant') : (on ? 'mdi:motion-sensor' : 'mdi:motion-sensor-off');
      const st = kind === 'motion' ? (on ? 'Motion' : 'Clear') : (on ? 'Open' : 'Closed');
      const ago = this._ago(id);
      const cls = on ? (kind === 'motion' ? 'on' : 'alert') : 'safe';
      return `<div class="lmini smn ${cls}" style="${style}" data-hold="more|${id}"><div class="ico"><ha-icon icon="${icon}"></ha-icon></div>
        <div class="lt"><div class="nm">${esc(name)}</div><div class="st">${st}${ago ? ' · ' + ago : ''}</div></div></div>`;
    };
    const anyOpen = [E.mainDoor, E.backDoor, E.middleDoor, E.winLiving, E.winBath, E.winBedroom].filter((id) => this._on(id)).length;
    return `<div class="card lcard scard wide" style="grid-row:2/4;grid-column:4/6">
      <div class="lhead"><h3><ha-icon icon="mdi:shield-search"></ha-icon>Sensors <span>${anyOpen ? `${anyOpen} open` : 'all closed'}</span></h3></div>
      <div class="lgrid sgrid">
        ${item(E.mainDoor, 'Main door', 'door')}${item(E.backDoor, 'Back door', 'door')}
        ${item(E.middleDoor, 'Middle', 'door')}${item(E.winBath, 'Bathroom', 'win')}
        ${item(E.winLiving, 'Living rm', 'win')}${item(E.winBedroom, 'Bedroom', 'win')}
        ${item(E.motion, 'Kitchen motion', 'motion', 'grid-column:1/-1')}
      </div></div>`;
  }

  _alarmPage() {
    const al = this._st(E.alarm) || 'unavailable';
    const cls = al === 'disarmed' ? 'safe' : al === 'triggered' || al === 'pending' ? 'alert' : al === 'unavailable' ? 'unav' : 'armed';
    const icon = al === 'disarmed' ? 'mdi:shield-check' : al === 'triggered' ? 'mdi:shield-alert' : al === 'unavailable' ? 'mdi:shield-off' : 'mdi:shield-lock';
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clr', '0', 'del'].map((k) =>
      `<div class="key ${k.length > 1 ? 'fn' : ''}" data-tap="key|${k}">${k === 'del' ? '<ha-icon icon="mdi:backspace-outline"></ha-icon>' : k === 'clr' ? 'C' : k}</div>`).join('');
    const door = (pos, id, name) => {
      const open = this._on(id);
      return this._tile({ pos, icon: open ? 'mdi:door-open' : 'mdi:door-closed', name, state: [open ? 'Open' : 'Closed', this._ago(id)].filter(Boolean).join(' · '), cls: open ? 'alert-soft' : 'safe', hold: `more|${id}` });
    };
    const mot = this._on(E.motion);
    const low = BATTERIES.map(([id, n]) => [n, parseFloat(this._st(id))]).filter((b) => !isNaN(b[1])).sort((a, b) => a[1] - b[1])[0];
    const sub = al === 'arming' ? 'Leave now – exit delay' : al === 'pending' ? 'Enter code now!' : al === 'disarmed' ? 'Doors and motion not watched' : al === 'triggered' ? 'Siren light on – disarm' : 'Doors and motion watched';
    return `<div class="grid">
      <div class="card keypad wide" style="grid-row:1/4;grid-column:1/4">
        <div class="disp" id="disp">${this._dispHtml()}</div>
        <div class="keys">${keys}</div>
        <div class="ad"><div class="abtn arm" data-tap="arm"><ha-icon icon="mdi:shield-lock"></ha-icon>Arm</div>
        <div class="abtn dis" data-tap="disarm"><ha-icon icon="mdi:shield-off-outline"></ha-icon>Disarm</div></div>
      </div>
      <div class="tile status wide ${cls}" style="grid-row:1;grid-column:4/6"><div class="hd"><div class="ico"><ha-icon icon="${icon}"></ha-icon></div>
        <div><div class="nm xl">${esc((ALARM_NAME[al] || al).toUpperCase())}</div><div class="st">${sub}</div></div></div></div>
      ${this._sensorCard(mot)}
    </div>`;
  }

  // ---------- CLIMATE ----------
  _climatePage() {
    const sys = this._on(E.heatingSys); const burner = this._on(E.burner);
    const temp = this._num(E.temp, 1); const hum = this._num(E.hum, 0);
    const target = this._pend?.[E.climate] ?? this._a(E.climate, 'temperature');
    const nightMode = this._on(E.nightPeriod);
    const fmtT = (v) => (v === undefined || v === null || isNaN(parseFloat(v)) ? '–' : `${parseFloat(v).toFixed(1)}°`);
    const comfort = this._pend?.[E.comfort] ?? this._st(E.comfort);
    const night = this._pend?.[E.night] ?? this._st(E.night);
    const t5 = (id) => (this._st(id) || '').slice(0, 5);
    const w = this._st(E.weather);
    return `<div class="grid">
      ${this._heatCard(temp, target, sys, burner, 'grid-row:1/3;grid-column:1', true)}
      <div class="card thermo wide ${sys ? '' : 'off'} ${burner ? 'burn' : ''}" style="grid-row:1/3;grid-column:2/4">
        <h3><ha-icon icon="mdi:thermostat"></ha-icon>Thermostat · ${nightMode ? 'Night' : 'Day'} mode${burner ? '<span class="flame"><ha-icon icon="mdi:fire"></ha-icon></span>' : ''}</h3>
        <div class="tb">
          <div class="cur"><span>Living room</span><b>${temp ?? '–'}°</b><i>${hum ?? '–'}% humidity</i></div>
          <div class="tgt">
            ${this._gauge(target, temp, sys)}
            <div class="tr">
              <div class="btn bigb" data-tap="temp|-0.5"><ha-icon icon="mdi:minus"></ha-icon></div>
              <div class="btn bigb" data-tap="temp|0.5"><ha-icon icon="mdi:plus"></ha-icon></div>
            </div>
          </div>
        </div>
        <div class="tf">${!sys ? 'Heating is off – tap Heating to start' : burner ? '🔥 Burner running' : 'Burner off – room is warm enough'}</div>
      </div>
      ${this._stepper({ pos: '1/4', icon: 'mdi:white-balance-sunny', name: 'Day temp', value: fmtT(comfort), minus: `num|${E.comfort}|-0.5`, plus: `num|${E.comfort}|0.5`, cls: nightMode ? '' : 'on-soft' })}
      ${this._stepper({ pos: '1/5', icon: 'mdi:weather-night', name: 'Night temp', value: fmtT(night), minus: `num|${E.night}|-0.5`, plus: `num|${E.night}|0.5`, cls: nightMode ? 'on-soft' : '' })}
      ${this._tile({ pos: '2/4', icon: 'mdi:clock-outline', name: 'Night period', state: `${t5(E.nightStart)} – ${t5(E.nightEnd)}`, hold: `more|${E.nightStart}` })}
      ${this._tile({ pos: '2/5', icon: 'mdi:home-export-outline', name: 'Auto off away', state: this._on(E.awayOff) ? 'On · after 1 h' : 'Off', cls: this._on(E.awayOff) ? 'on' : '', tap: `toggle|${E.awayOff}` })}
      ${this._stat({ pos: '3/1', icon: 'mdi:fire', name: 'Heating today', value: this._hm(E.burnHeat) })}
      ${this._stat({ pos: '3/2', icon: 'mdi:water-boiler', name: 'Hot water today', value: this._hm(E.burnWater) })}
      ${this._stat({ pos: '3/3', icon: 'mdi:barrel', name: 'Oil today', value: `${this._num(E.oil, 1) ?? '–'} L` })}
      ${this._stat({ pos: '3/4', icon: 'mdi:water-percent', name: 'Humidity', value: `${hum ?? '–'}%`, hold: `more|${E.hum}` })}
      ${this._stat({ pos: '3/5', icon: `mdi:${WX_ICON[w] || 'weather-cloudy'}`, name: 'Outside', value: `${this._a(E.weather, 'temperature') !== undefined ? Math.round(this._a(E.weather, 'temperature')) : '–'}°`, hold: `more|${E.weather}` })}
    </div>`;
  }

  // ---------- ENERGY ----------
  _energy() {
    const W = (id) => { const v = parseFloat(this._st(id)); return isNaN(v) ? '–' : `${Math.round(v)} W`; };
    const scene = this._st(E.scene);
    const bg = { clear_day: 'bg_day', clear_night: 'bg_night', partly_day: 'bg_partly_day', partly_night: 'bg_partly_night', cloudy_day: 'bg_cloudy_day', cloudy_night: 'bg_cloudy_night' }[scene] || 'bg_day';
    const img = (n) => `<img src="/local/energy/${n}.svg?v=${SCENE_V}" alt="">`;
    const w = this._st(E.weather);
    const over = [
      [this._on(E.living), 'light_living'], [this._on(E.kitchen), 'light_kitchen'],
      [this._on(E.bedroom) || this._on(E.bedroomTop), 'light_bedroom'], [this._on(E.entrance), 'light_entrance'],
      [this._on(E.outdoor), 'light_outdoor'], [this._on(E.burner), 'smoke'],
      [['rainy', 'pouring', 'lightning-rainy'].includes(w), 'rain'],
    ].filter((o) => o[0]).map((o) => img(o[1])).join('');
    const lbl = (cls, name, val, sub) => `<div class="lbl ${cls}"><small>${name}</small><b>${val}</b><i>${sub}</i></div>`;
    const num = (id, d, u) => { const v = parseFloat(this._st(id)); return isNaN(v) ? '–' : `${v.toFixed(d)}${u}`; };
    return `<div class="egrid">
      <div class="scene"><div class="sc">${img(bg)}${over}</div>
        <div class="lbls">
          ${lbl('amber', 'Power grid', W(E.totalPower), 'total incl. rack')}
          ${lbl('blue', 'Home', W(E.homePower), 'whole apartment')}
          ${lbl('teal', 'Rack', W(E.rack), 'network · Starlink · HA')}
          ${lbl('sky', 'AC &amp; media', W(E.acPower), 'AC · PC · TV · PlayStation')}
          ${lbl('orange', 'Heating', this._on(E.burner) ? 'ON' : 'off', `${this._num(E.temp, 1) ?? '–'}° inside`)}
        </div></div>
      <div class="erow">
        ${this._stat({ pos: '1/1', icon: 'mdi:currency-eur', name: 'Cost today', value: `€${num(E.costToday, 2, '')}<i>€${num(E.costMonth, 2, '')} month</i>`, cls: 'c-amber' })}
        ${this._stat({ pos: '1/2', icon: 'mdi:transmission-tower', name: 'Energy today', value: `${num(E.energyToday, 1, ' kWh')}<i>${num(E.energyMonth, 0, ' kWh')} month</i>`, cls: 'c-blue', hold: `more|${E.energyToday}` })}
        ${this._stat({ pos: '1/3', icon: 'mdi:server-network', name: 'Rack today', value: `${num(E.rackToday, 1, ' kWh')}<i>€${num(E.rackCost, 2, '')}</i>`, cls: 'c-teal' })}
        ${this._stat({ pos: '1/4', icon: 'mdi:fire', name: 'Burner today', value: `${this._hm(E.burnHeat)}<i>${this._num(E.oil, 1) ?? '–'} L oil</i>`, cls: 'c-orange' })}
        ${this._stat({ pos: '1/5', icon: `mdi:${WX_ICON[w] || 'weather-cloudy'}`, name: 'Weather', value: `${WX_NAME[w] || w || '–'}<i>${this._a(E.weather, 'temperature') ?? '–'}° outside</i>`, cls: 'c-sky' })}
      </div></div>`;
  }

  // ---------- SYSTEM ----------
  _sgroup(row, icon, title, items) {
    return `<div class="card lcard sgcard wide" style="grid-row:${row};grid-column:1/6">
      <div class="lhead"><h3><ha-icon icon="${icon}"></ha-icon>${title}</h3></div>
      <div class="sggrid">${items.map(([ic, nm, val, cls, id]) => `<div class="smini ${cls}" data-hold="more|${id}">
        <div class="sh"><div class="ico"><ha-icon icon="${ic}"></ha-icon></div><span>${esc(nm)}</span></div><b>${val}</b></div>`).join('')}</div></div>`;
  }

  _system() {
    const n = (id, d) => this._num(id, d);
    const lvl = (v, warn, bad) => (v === null ? 'unav' : parseFloat(v) >= bad ? 'bad' : parseFloat(v) >= warn ? 'warn' : 'good');
    const okc = (id) => (this._on(id) ? 'good' : 'bad');
    const zb = n(E.zbLast, 0);
    const bats = BATTERIES.map(([id, nm]) => [nm, parseFloat(this._st(id)), id]).filter((b) => !isNaN(b[1])).sort((a, b) => a[1] - b[1]);
    const batHtml = bats.map(([nm, v, id]) => `<div class="bat" data-hold="more|${id}"><span>${esc(nm)}</span>
      <div class="bar"><div style="width:${Math.max(3, v)}%" class="${v < 15 ? 'bad' : v < 30 ? 'warn' : 'good'}"></div></div><b>${Math.round(v)}%</b></div>`).join('');
    return `<div class="grid">
      ${this._sgroup('1', 'mdi:lan', 'Network', [
        ['mdi:zigbee', 'Zigbee', this._on(E.z2m) ? 'Online' : 'OFFLINE', okc(E.z2m), E.z2m],
        ['mdi:web', 'Internet', this._on(E.internet) ? 'Online' : 'OFFLINE', okc(E.internet), E.internet],
        ['mdi:timer-sand', 'Last Zigbee', zb === null ? '–' : `${zb} min`, lvl(zb, 30, 60), E.zbLast],
        ['mdi:access-point', 'SLZB chip', `${n(E.slzbTemp, 0) ?? '–'}°C`, lvl(n(E.slzbTemp, 0), 60, 75), E.slzbTemp],
        ['mdi:water-boiler', 'Boiler relay', this._st(E.boilerTemp) === 'unavailable' || !this._s(E.boilerTemp) ? 'OFFLINE' : `${n(E.boilerTemp, 0)}°C`, this._st(E.boilerTemp) === 'unavailable' ? 'bad' : 'good', E.boilerTemp],
      ])}
      ${this._sgroup('2', 'mdi:server', 'Server & power', [
        ['mdi:chip', 'CPU', `${n(E.cpu, 0) ?? '–'}%`, lvl(n(E.cpu, 0), 70, 90), E.cpu],
        ['mdi:memory', 'RAM', `${n(E.ram, 1) ?? '–'} GB`, lvl(n(E.ram, 1), 12, 14.5), E.ram],
        ['mdi:thermometer', 'Server temp', `${n(E.cpuTemp, 0) ?? '–'}°C`, lvl(n(E.cpuTemp, 0), 70, 85), E.cpuTemp],
        ['mdi:server-network', 'Rack', `${n(E.rack, 0) ?? '–'} W`, 'good', E.rack],
        ['mdi:tablet', 'Tablet', `${n(E.tabletBat, 0) ?? '–'}%`, lvl(100 - (n(E.tabletBat, 0) ?? 100), 75, 90), E.tabletBat],
      ])}
      <div class="card bats wide" style="grid-row:3;grid-column:1/5"><h3><ha-icon icon="mdi:battery-heart-variant"></ha-icon>Sensor batteries</h3><div class="bl">${batHtml}</div></div>
      ${this._tile({ pos: '3/5', icon: 'mdi:restart', name: 'Restart tablet', state: 'Browser only', tap: `press|${E.tabletRestart}` })}
    </div>`;
  }

  // ---------- CAMERAS (picture only – no audio anywhere) ----------
  _camUrl(cam, w) {
    const pic = this._a(cam.id, 'entity_picture');
    if (!pic) return '';
    return `${pic}${pic.includes('?') ? '&' : '?'}width=${w}&_=${Date.now()}`;
  }
  _camTick() {
    if (this._config.page !== 'cameras' || !this._hass || document.hidden) return;
    if (!this._camPaused && Date.now() - (this._camLast || 0) > CAM_IDLE_MS) {
      this._camPaused = true; this._camFull = null; this._sig = null; this.hass = this._hass; return;
    }
    if (this._camPaused) return;
    this._camSrc = this._camSrc || {};
    this.shadowRoot.querySelectorAll('img[data-cam]').forEach((img) => {
      if (img._busy) return;
      const cam = CAMS[parseInt(img.dataset.cam, 10)];
      const url = this._camUrl(cam, parseInt(img.dataset.w, 10));
      if (!url) return;
      img._busy = true;
      const pre = new Image();
      pre.onload = () => { img.src = url; this._camSrc[cam.id + img.dataset.w] = url; img._busy = false; img.classList.remove('nopic'); };
      pre.onerror = () => { img._busy = false; img.classList.add('nopic'); };
      pre.src = url;
    });
  }
  _cameras() {
    this._camSrc = this._camSrc || {};
    const badge = (c) => {
      if (c.person && this._on(c.person)) return '<b class="cb person"><ha-icon icon="mdi:walk"></ha-icon>Person</b>';
      if (c.motion && this._on(c.motion)) return '<b class="cb motion"><ha-icon icon="mdi:motion-sensor"></ha-icon>Motion</b>';
      return '';
    };
    const img = (c, i, w) => `<img data-cam="${i}" data-w="${w}" src="${this._camSrc[c.id + w] || this._camUrl(c, w)}" alt="">`;
    const tiles = CAMS.map((c, i) => `<div class="cam" data-tap="cam|${i}">${img(c, i, 960)}
      <div class="cn"><ha-icon icon="mdi:cctv"></ha-icon>${esc(c.name)}</div>${badge(c)}</div>`).join('');
    const full = this._camFull !== null && this._camFull !== undefined ? CAMS[this._camFull] : null;
    const fullHtml = full ? `<div class="camfull" data-tap="cam|close">${img(full, this._camFull, 1920)}
      <div class="cn big"><ha-icon icon="mdi:cctv"></ha-icon>${esc(full.name)}</div>${badge(full)}
      <div class="camclose"><ha-icon icon="mdi:close"></ha-icon></div></div>` : '';
    const paused = this._camPaused ? `<div class="campause" data-tap="camresume"><ha-icon icon="mdi:play-circle"></ha-icon><span>Tap to show the cameras</span></div>` : '';
    return `<div class="camgrid">${tiles}${fullHtml}${paused}</div>`;
  }


  // ---------- WEATHER (Aura-style drawn scene) ----------
  _compass(b) {
    const d = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return isNaN(b) ? '–' : d[Math.round(((b % 360) + 360) % 360 / 45) % 8];
  }
  _beaufort(k) {
    const t = [[1, 'Calm'], [6, 'Light air'], [12, 'Light breeze'], [20, 'Gentle breeze'], [29, 'Moderate breeze'], [39, 'Fresh breeze'], [50, 'Strong breeze'], [62, 'Near gale'], [75, 'Gale'], [89, 'Strong gale'], [999, 'Storm']];
    return isNaN(k) ? '' : t.find(([m]) => k < m)[1];
  }
  _wxScene() {
    const w = this._st(E.weather) || 'cloudy';
    const day = this._st(E.sun) === 'above_horizon';
    const cc = parseFloat(this._a(E.weather, 'cloud_coverage'));
    const wind = parseFloat(this._a(E.weather, 'wind_speed')) || 0;
    const rain = ['rainy', 'pouring', 'lightning-rainy', 'snowy-rainy', 'hail'].includes(w);
    const storm = ['lightning', 'lightning-rainy'].includes(w);
    const fog = w === 'fog';
    const nClouds = rain || ['cloudy', 'fog'].includes(w) ? 4 : isNaN(cc) ? (w === 'partlycloudy' ? 2 : 0) : Math.min(4, Math.round(cc / 25));
    const lit = [E.kitchen, E.living, E.bedroom, E.cabinet, E.desk, E.pc, E.tv, E.entrance, E.bath, E.hall].some((id) => this._on(id));
    const smoke = this._on(E.burner);
    const windy = wind >= 30;
    const key = [w, day, nClouds, windy, lit, smoke].join('|');
    if (key === this._wxKey) return null;
    this._wxKey = key;
    const cloud = (x, y, sc, dur, delay) => `<g class="wx-cloud" style="animation-duration:${dur}s;animation-delay:-${delay}s"><path transform="translate(${x} ${y}) scale(${sc})" d="M10 40 a18 18 0 0 1 8-34 a24 24 0 0 1 44-6 a20 20 0 0 1 30 18 a14 14 0 0 1-4 22 z"/></g>`;
    const clouds = [cloud(150, 30, 1.1, 90, 10), cloud(330, 12, 1.4, 120, 50), cloud(470, 46, 0.9, 100, 80), cloud(40, 70, 0.8, 140, 30)].slice(0, nClouds).join('');
    const tree = (x, y, h) => `<g class="wx-tree ${windy ? 'sway' : ''}" style="transform-origin:${x}px ${y}px"><path d="M${x} ${y} v-${h * 0.45} M${x - h * 0.22} ${y - h * 0.4} L${x} ${y - h} L${x + h * 0.22} ${y - h * 0.4} Z"/></g>`;
    let sky = '';
    if (day && !rain && nClouds < 4) sky += `<g class="wx-sunrays"><circle cx="520" cy="54" r="22"/><path d="M520 18v-10M520 90v10M484 54h-10M556 54h10M495 29l-7-7M545 79l7 7M545 29l7-7M495 79l-7 7"/></g>`;
    if (!day && !rain) sky += `<path class="wx-moon" d="M528 34 a24 24 0 1 0 18 40 a19 19 0 1 1 -18 -40z"/>` +
      (nClouds < 3 ? Array.from({ length: 14 }, (_, i) => `<circle class="wx-star" cx="${30 + (i * 83) % 560}" cy="${12 + (i * 37) % 90}" r="${1 + (i % 3) * 0.6}" style="animation-delay:-${(i * 0.7) % 5}s"/>`).join('') : '');
    const rainLines = rain ? `<g class="wx-rain">${Array.from({ length: 34 }, (_, i) => `<line x1="${(i * 41) % 600}" y1="${(i * 23) % 120}" x2="${(i * 41) % 600 - 6}" y2="${(i * 23) % 120 + 16}" style="animation-delay:-${(i * 0.13) % 1.1}s"/>`).join('')}</g>` : '';
    const windLines = windy && !rain ? `<g class="wx-wind"><path d="M40 120 h90 q14 0 14 -10" /><path d="M200 150 h120 q12 0 12 8"/><path d="M90 175 h70"/></g>` : '';
    const fogLines = fog ? `<g class="wx-fog"><path d="M0 150 h600"/><path d="M30 170 h540"/><path d="M0 190 h600"/></g>` : '';
    return `<svg class="wx-svg ${storm ? 'storm' : ''}" viewBox="0 0 600 240" fill="none" stroke-linecap="round" stroke-linejoin="round">
      ${sky}${clouds}${windLines}
      <path class="wx-hill" d="M0 214 C120 196 220 202 330 192 S520 184 600 196"/>
      <path class="wx-hill b" d="M0 230 C160 220 300 226 420 218 S560 214 600 220"/>
      ${tree(70, 214, 70)}${tree(112, 212, 50)}${tree(560, 200, 62)}
      <g class="wx-house"><path d="M372 196 v-52 h92 v52"/><path d="M362 148 L418 104 L474 148"/><path d="M446 126 v-18 h10 v26"/>
        <rect class="wx-win ${lit ? 'lit' : ''}" x="386" y="160" width="22" height="20" rx="2"/><path d="M397 160v20M386 170h22"/>
        <path d="M428 196 v-30 h20 v30"/></g>
      ${smoke ? '<g class="wx-smoke"><circle cx="451" cy="98" r="5"/><circle cx="457" cy="84" r="7"/><circle cx="452" cy="66" r="9"/></g>' : ''}
      ${fogLines}${rainLines}${storm ? '<path class="wx-bolt" d="M250 40 l-18 38 h16 l-12 34 l30 -44 h-16 l12 -28z"/>' : ''}
    </svg>`;
  }
  _weather() {
    const a = this.shadowRoot.querySelector('.wxhero');
    const w = this._st(E.weather) || 'cloudy';
    const at = (k) => this._a(E.weather, k);
    const t = at('temperature');
    const now = new Date();
    const today = (this._a(E.forecast, 'forecast') || []).find((f) => new Date(f.datetime).toDateString() === now.toDateString());
    if (a) {
      const sc = this._wxScene();
      if (sc !== null) a.querySelector('.wxscene').innerHTML = sc;
      const chip = (i, txt) => `<span class="chip"><ha-icon icon="${i}"></ha-icon>${txt}</span>`;
      a.querySelector('.wxcopy').innerHTML = `
        <span class="sdate2">${now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).toUpperCase()}</span>
        <div class="wxtemp">${t !== undefined ? Math.round(t) : '–'}<sup>°</sup></div>
        <div class="wxcond">${WX_NAME[w] || w}</div>
        <div class="chips">
          ${today ? chip('mdi:thermometer-lines', `<b>${Math.round(today.temperature)}°</b><i>${today.templow !== undefined ? Math.round(today.templow) + '°' : ''}</i>`) : ''}
          ${chip('mdi:water-percent', `${at('humidity') ?? '–'}%`)}
          ${chip('mdi:weather-windy', `${at('wind_speed') !== undefined ? Math.round(at('wind_speed')) : '–'} km/h`)}
        </div>`;
    }
    // tiles
    const ws = parseFloat(at('wind_speed')), wb = parseFloat(at('wind_bearing'));
    const rise = this._a(E.sun, 'next_rising'), set = this._a(E.sun, 'next_setting');
    const nextSun = rise && set ? (new Date(rise) < new Date(set) ? ['Sunrise', rise] : ['Sunset', set]) : null;
    const row = (k, v) => `<div class="wxrow"><span>${k}</span><b>${v}</b></div>`;
    const tile = (icon, name, big, rows, extra = '') => `<div class="tile wxt"><div class="hd"><div class="ico"><ha-icon icon="${icon}"></ha-icon></div><div class="nm">${name}</div>${extra}</div>
      <div class="big">${big}</div>${rows}</div>`;
    const compass = isNaN(wb) ? '' : `<svg class="wxcomp" viewBox="0 0 60 60"><circle cx="30" cy="30" r="26"/><path d="M30 6v5M30 49v5M6 30h5M49 30h5"/>
      <g transform="rotate(${wb + 180} 30 30)"><path class="arr" d="M30 12 L37 34 L30 29 L23 34 Z"/></g></svg>`;
    const tiles = `<div class="wxtiles">
      ${tile('mdi:weather-windy', 'Wind', `${isNaN(ws) ? '–' : Math.round(ws)} <small>km/h</small>`, row('From', `${this._compass(wb)} (${isNaN(wb) ? '–' : Math.round(wb)}°)`) + row('Feels', this._beaufort(ws)), compass)}
      ${tile('mdi:water-percent', 'Humidity', `${at('humidity') ?? '–'}<small>%</small>`, row('Dew point', `${at('dew_point') ?? '–'}°`) + row('Clouds', `${at('cloud_coverage') !== undefined ? Math.round(at('cloud_coverage')) : '–'}%`))}
      ${tile('mdi:gauge', 'Pressure', `${at('pressure') !== undefined ? Math.round(at('pressure')) : '–'} <small>hPa</small>`, row('UV index', at('uv_index') ?? '–') + row('Source', 'met.no'))}
      ${tile('mdi:weather-sunset', 'Sun', nextSun ? `<small>${nextSun[0]}</small> ${hhmm(new Date(nextSun[1]))}` : '–', row('Sunrise', rise ? hhmm(new Date(rise)) : '–') + row('Sunset', set ? hhmm(new Date(set)) : '–'))}
    </div>`;
    // hourly (every 2 h, next 24 h)
    const hrs = (this._fcH || []).filter((f) => new Date(f.datetime) >= new Date(now - 3600e3)).filter((_, i) => i % 2 === 0).slice(0, 12);
    let hourly = '<div class="wxwait">Loading the hourly forecast…</div>';
    if (hrs.length) {
      const temps = hrs.map((f) => f.temperature);
      const lo = Math.min(...temps) - 1, hi = Math.max(...temps) + 1;
      const pts = hrs.map((f, i) => [((i + 0.5) / hrs.length) * 1000, 70 - ((f.temperature - lo) / (hi - lo || 1)) * 56]);
      const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
      hourly = `<svg class="wxchart" viewBox="0 0 1000 80" preserveAspectRatio="none"><defs><linearGradient id="wxg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f29a7c" stop-opacity=".35"/><stop offset="1" stop-color="#f29a7c" stop-opacity="0"/></linearGradient></defs>
        <path d="${line} L${pts[pts.length - 1][0]} 80 L${pts[0][0]} 80 Z" fill="url(#wxg)"/><path d="${line}" fill="none" stroke="#f29a7c" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>
        <div class="wxhours" style="grid-template-columns:repeat(${hrs.length},1fr)">${hrs.map((f, i) => `<div class="wxh ${i === 0 ? 'wxnow' : ''}">
          <span>${i === 0 ? 'Now' : hhmm(new Date(f.datetime))}</span><ha-icon icon="mdi:${WX_ICON[f.condition] || 'weather-cloudy'}"></ha-icon><b>${Math.round(f.temperature)}°</b>
          ${f.precipitation > 0 ? `<i>${f.precipitation} mm</i>` : `<i class="w">${Math.round(f.wind_speed)} km/h</i>`}</div>`).join('')}</div>`;
    }
    // next days
    const days = (this._a(E.forecast, 'forecast') || []).slice(0, 5);
    const all = days.flatMap((d) => [d.temperature, d.templow ?? d.temperature]);
    const dmin = Math.min(...all), dmax = Math.max(...all);
    const dayRows = days.map((d) => {
      const lo = d.templow ?? d.temperature, l = ((lo - dmin) / (dmax - dmin || 1)) * 100, r = ((d.temperature - dmin) / (dmax - dmin || 1)) * 100;
      const name = new Date(d.datetime).toDateString() === now.toDateString() ? 'Today' : new Date(d.datetime).toLocaleDateString('en-GB', { weekday: 'short' });
      return `<div class="wxd"><span class="dn">${name}</span><ha-icon icon="mdi:${WX_ICON[d.condition] || 'weather-cloudy'}"></ha-icon>
        <span class="lo">${Math.round(lo)}°</span><div class="rng"><i style="left:${l}%;width:${Math.max(4, r - l)}%"></i></div><span class="hi">${Math.round(d.temperature)}°</span></div>`;
    }).join('');
    return `${tiles}<div class="wxbottom">
      <div class="card wxhourly"><h3><ha-icon icon="mdi:clock-outline"></ha-icon>Next hours</h3>${hourly}</div>
      <div class="card wxdays"><h3><ha-icon icon="mdi:calendar-week"></ha-icon>Next days</h3>${dayRows}</div></div>`;
  }

  _placeholder() {
    const old = this._config.old?.[this._config.page];
    return `<div class="soon"><ha-icon icon="mdi:hammer-wrench"></ha-icon><b>${esc(this._config.page)}</b><span>New design coming soon</span>
      ${old ? `<div class="oldbtn" data-tap="url|${esc(old)}">Open the current ${esc(this._config.page)} page</div>` : ''}</div>`;
  }

  _isMobile() {
    const l = this._config.layout;
    if (l === 'mobile') return true;
    if (l === 'tablet') return false;
    return window.innerWidth < 700;
  }

  _wxCard() {
    const now = new Date(); const today = now.toDateString();
    const fc = (this._a(E.forecast, 'forecast') || []).filter((f) => new Date(f.datetime).toDateString() !== today && new Date(f.datetime) > now - 864e5).slice(0, 3);
    const days = fc.map((f) => `<div class="day"><b>${new Date(f.datetime).toLocaleDateString('en-GB', { weekday: 'short' })}</b><ha-icon icon="mdi:${WX_ICON[f.condition] || 'weather-cloudy'}"></ha-icon><span>${Math.round(f.temperature)}°${f.templow !== undefined ? `<i>${Math.round(f.templow)}°</i>` : ''}</span></div>`).join('');
    const rise = this._a(E.sun, 'next_rising'), set = this._a(E.sun, 'next_setting');
    return `<div class="card wxcard wide"><div class="days">${days}</div><div class="sun">
      <div><ha-icon class="up" icon="mdi:weather-sunset-up"></ha-icon><b>${rise ? hhmm(new Date(rise)) : '–'}</b></div>
      <div><ha-icon class="down" icon="mdi:weather-sunset-down"></ha-icon><b>${set ? hhmm(new Date(set)) : '–'}</b></div></div></div>`;
  }

  _saver() {
    const now = new Date();
    this._minute = hhmm(now);
    const h = now.getHours();
    const night = h >= 23 || h < 7;
    const greet = h < 5 ? 'Good night' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : h < 23 ? 'Good evening' : 'Good night';
    const date = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    const w = this._st(E.weather) || 'cloudy';
    const t = this._a(E.weather, 'temperature');
    const today = new Date(now.toDateString());
    const fc = (this._a(E.forecast, 'forecast') || []).filter((f) => new Date(new Date(f.datetime).toDateString()) > today).slice(0, 4);
    const days = fc.map((f) => `<div class="sd"><b>${new Date(f.datetime).toLocaleDateString('en-GB', { weekday: 'short' })}</b>
      <ha-icon icon="mdi:${WX_ICON[f.condition] || 'weather-cloudy'}"></ha-icon><span>${Math.round(f.temperature)}°<i>${f.templow !== undefined ? Math.round(f.templow) + '°' : ''}</i></span></div>`).join('');
    const rise = this._a(E.sun, 'next_rising'), set = this._a(E.sun, 'next_setting');
    return `<div class="sgreet">${greet}, <b>ChrisPom</b></div>
      <div class="smid"><div class="sclock">${hhmm(now)}</div><div class="sdate">${date}</div></div>
      <div class="sbar">
        <div class="snow"><ha-icon icon="mdi:${WX_ICON[w] || 'weather-cloudy'}"></ha-icon><div><b>${t !== undefined ? Math.round(t) + '°' : '–'}</b><span>${WX_NAME[w] || w}</span></div></div>
        <div class="ssep"></div><div class="sdays">${days}</div><div class="ssep"></div>
        <div class="ssun"><div><ha-icon class="up" icon="mdi:weather-sunset-up"></ha-icon>${rise ? hhmm(new Date(rise)) : '–'}</div>
          <div><ha-icon class="down" icon="mdi:weather-sunset-down"></ha-icon>${set ? hhmm(new Date(set)) : '–'}</div></div>
      </div>`;
  }

  _ambKindNow() {
    const w = this._st(E.weather) || 'cloudy';
    const day = this._st(E.sun) === 'above_horizon';
    if (['lightning', 'lightning-rainy'].includes(w)) return 'storm';
    if (['rainy', 'pouring', 'snowy-rainy', 'hail'].includes(w)) return 'rain';
    if (['cloudy', 'fog', 'exceptional'].includes(w)) return 'cloudy';
    if (w === 'partlycloudy') return day ? 'partly' : 'partly-night';
    if (w === 'clear-night' || !day) return 'stars';
    return 'sun';
  }

  _ambHtml(kind) {
    const r = (a, b) => (a + Math.random() * (b - a)).toFixed(2);
    let h = '';
    const clouds = (n, op) => { for (let i = 0; i < n; i++) h += `<i class="cloud" style="top:${r(2, 40)}%;--w:${r(38, 60)}vw;--o:${op};animation-duration:${r(110, 170)}s;animation-delay:-${r(0, 160)}s"></i>`; };
    const stars = (n) => { for (let i = 0; i < n; i++) h += `<i class="star" style="left:${r(0, 100)}%;top:${r(0, 70)}%;--s:${r(2, 4)}px;animation-duration:${r(3, 7)}s;animation-delay:-${r(0, 7)}s"></i>`; };
    if (kind === 'rain' || kind === 'storm') {
      h += '<i class="tint"></i>';
      clouds(2, 0.35);
      const shape = () => `${r(42, 58)}% ${r(42, 58)}% ${r(44, 56)}% ${r(44, 56)}% / ${r(46, 60)}% ${r(46, 60)}% ${r(40, 54)}% ${r(40, 54)}%`;
      for (let i = 0; i < 46; i++) { const sz = Math.random() < 0.75 ? r(6, 14) : r(16, 30); h += `<i class="bead" style="left:${r(0, 100)}%;top:${r(0, 100)}%;--s:${sz}px;--h:${r(0.85, 1.15)};border-radius:${shape()}"></i>`; }
      for (let i = 0; i < 16; i++) h += `<i class="drop" style="left:${r(1, 99)}%;--s:${r(16, 30)}px;animation-duration:${r(7, 15)}s;animation-delay:-${r(0, 15)}s"></i>`;
      if (kind === 'storm') h += '<i class="flash"></i>';
    } else if (kind === 'cloudy') {
      clouds(4, 0.5);
    } else if (kind === 'partly') {
      h += '<i class="sunglow"></i>'; clouds(3, 0.4);
    } else if (kind === 'partly-night') {
      stars(22); clouds(3, 0.3);
    } else if (kind === 'stars') {
      stars(40);
    } else {
      h += '<i class="sunglow"></i>';
    }
    return `<div class="amb amb-${kind}">${h}</div>`;
  }

  _render() {
    if (!this._hass || !this.shadowRoot) return;
    if (this._config.page === 'screensaver') {
      const h = new Date().getHours();
      const night = h >= 23 || h < 7;
      const kind = this._ambKindNow();
      let root = this.shadowRoot.querySelector('.saver');
      if (!root || this._ambKind !== kind) {
        this._ambKind = kind;
        this.shadowRoot.innerHTML = `<style>${CSS}</style><div class="tt ${this._lite() ? 'lite' : ''}"><div class="saver">${this._ambHtml(kind)}<div class="scontent"></div></div></div>`;
        root = this.shadowRoot.querySelector('.saver');
      }
      root.classList.toggle('night', night);
      root.querySelector('.scontent').innerHTML = this._saver();
      this._fitHeight();
      return;
    }
    this._m = this._isMobile();
    const page = this._config.page;
    const pages = { home: () => this._home(), lights: () => this._lights(), cameras: () => this._cameras(), alarm: () => this._alarmPage(),
      climate: () => this._climatePage(), energy: () => this._energy(), system: () => this._system(), weather: () => '' };
    const body = (pages[page] || (() => this._placeholder()))();
    // skeleton is built once per page/layout, so the orb animation never restarts
    const key = `${page}|${this._m ? 'm' : 't'}`;
    if (this._skel !== key || !this.shadowRoot.querySelector('main')) {
      this._skel = key;
      const head = page === 'home' ? STAGE_HTML : page === 'weather' ? '<div class="wxhero"><div class="wxcopy"></div><div class="wxscene"></div></div>' : '<div class="top phead"></div>';
      this._wxKey = null;
      this.shadowRoot.innerHTML = `<style>${CSS}${this._m ? MCSS : ''}</style>
        <div class="tt ${this._m ? 'm' : ''} ${this._lite() ? 'lite' : ''}"><div class="rail">${this._rail()}</div>
        <main>${head}<div class="body pg-${page}"></div></main></div>`;
    }
    if (page === 'home') this._updateStage();
    else if (page !== 'weather') morph(this.shadowRoot.querySelector('.top'), this._phead(page));
    morph(this.shadowRoot.querySelector('.body'), page === 'weather' ? this._weather() : body);
    this._renderLog();
    this._fitHeight();
  }

  // ---------- AURA STAGE (Home): clock, greeting, chips + living orb ----------
  _mood() {
    const probs = this._problems();
    const h = new Date().getHours();
    const lights = [E.kitchen, E.living, E.bedroom, E.cabinet, E.desk, E.pc, E.tv, E.entrance, E.outdoor, E.closet, E.bath, E.hall].filter((id) => this._on(id));
    const temp = parseFloat(this._st(E.temp));
    const watts = parseFloat(this._st(E.totalPower));
    const burner = this._on(E.burner);
    const mood = probs.length ? 'alert' : (h >= 23 || h < 6) && !lights.length ? 'night' : burner || watts > 1500 ? 'active' : 'calm';
    const t = isNaN(temp) ? 20 : temp;
    const hue = mood === 'alert' ? 6 : Math.round(210 + Math.min(1, Math.max(0, (t - 16) / 6)) * 175) % 360;
    const tempo = mood === 'alert' ? 1.6 : isNaN(watts) ? 6.5 : Math.round(Math.max(2.2, Math.min(6.5, 6.5 - watts / 700)) * 4) / 4;
    const caption = mood === 'alert' ? probs[0] : { night: 'House resting', active: burner ? 'Heating on' : 'House working', calm: 'All calm' }[mood];
    return { mood, hue, tempo, caption, lights: lights.length, watts, probs };
  }

  _updateStage() {
    const st = this.shadowRoot.querySelector('.stage');
    if (!st) return;
    const m = this._mood();
    st.dataset.mood = m.mood;
    st.style.setProperty('--orb-hue', m.hue);
    st.style.setProperty('--orb-tempo', `${m.tempo}s`);
    const orb = st.querySelector('.orb');
    orb.dataset.tap = 'nav|alarm';
    st.querySelector('.orb-cap').textContent = m.caption;
    const now = new Date();
    this._minute = hhmm(now);
    const h = now.getHours();
    const greet = h < 5 ? 'Good night' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : h < 23 ? 'Good evening' : 'Good night';
    const date = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).toUpperCase();
    const w = this._st(E.weather) || 'cloudy';
    const wt = this._a(E.weather, 'temperature');
    const temp = this._num(E.temp, 1);
    const today = now.toDateString();
    const fc = (this._a(E.forecast, 'forecast') || []).filter((f) => new Date(f.datetime).toDateString() !== today && new Date(f.datetime) > now - 864e5).slice(0, 3);
    const rise = this._a(E.sun, 'next_rising'), set = this._a(E.sun, 'next_setting');
    const chip = (icon, txt, tap, cls = '') => `<span class="chip ${cls}" ${tap ? `data-tap="${tap}"` : ''}><ha-icon icon="${icon}"></ha-icon>${txt}</span>`;
    const days = fc.map((f) => chip(`mdi:${WX_ICON[f.condition] || 'weather-cloudy'}`,
      `${new Date(f.datetime).toLocaleDateString('en-GB', { weekday: 'short' })} <b>${Math.round(f.temperature)}°</b>${f.templow !== undefined ? `<i>${Math.round(f.templow)}°</i>` : ''}`, `more|${E.weather}`, 'dchip')).join('');
    const todayF = (this._a(E.forecast, 'forecast') || []).find((f) => new Date(f.datetime).toDateString() === today);
    st.querySelector('.stage-wx').innerHTML = `
        <div class="swx" data-tap="nav|weather">
          <ha-icon icon="mdi:${WX_ICON[w] || 'weather-cloudy'}"></ha-icon>
          <div><b>${wt !== undefined ? Math.round(wt) + '°' : '–'}</b><span>${WX_NAME[w] || w}</span>
          ${todayF ? `<i>↑ ${Math.round(todayF.temperature)}°&nbsp;&nbsp;↓ ${todayF.templow !== undefined ? Math.round(todayF.templow) : '–'}°</i>` : ''}
          <em><ha-icon icon="mdi:weather-sunset-up"></ha-icon>${rise ? hhmm(new Date(rise)) : '–'}<ha-icon class="dn" icon="mdi:weather-sunset-down"></ha-icon>${set ? hhmm(new Date(set)) : '–'}</em></div>
        </div>
`;
    st.querySelector('.stage-copy').innerHTML = `
      <span class="sdate2">${date}</span>
      <div class="srow">
        <div><div class="clock">${hhmm(now)}</div>
          <div class="greet">${greet}, <b>ChrisPom</b></div></div>
      </div>
      <div class="chips">
        ${chip('mdi:lightbulb-group', m.lights ? `${m.lights} light${m.lights > 1 ? 's' : ''} on` : 'Lights off', 'nav|lights', m.lights ? 'warm' : '')}
        ${chip('mdi:thermometer', `${temp ?? '–'}° inside`, 'nav|climate')}
        ${chip('mdi:lightning-bolt', isNaN(m.watts) ? '– W' : `${Math.round(m.watts)} W`, 'nav|energy')}
      </div>`;
  }
}

const STAGE_HTML = `<div class="stage" data-mood="calm"><div class="stage-copy"></div>
  <div class="orb-zone"><div class="orbit-halo"></div>
    <svg class="orbit" viewBox="0 0 360 360" fill="none" stroke="currentColor" stroke-width=".7">
      <circle cx="180" cy="180" r="97" opacity=".43"/><circle cx="180" cy="180" r="119" opacity=".86"/><circle cx="180" cy="180" r="139" class="track"/><circle cx="180" cy="180" r="153" opacity=".37"/>
      <ellipse cx="180" cy="180" rx="158" ry="75" transform="rotate(-32 180 180)" opacity=".66"/><ellipse cx="180" cy="180" rx="157" ry="86" transform="rotate(33 180 180)" opacity=".32"/>
      <g class="ring-cal"><circle cx="180" cy="180" r="165" stroke-dasharray="1 10" opacity=".78"/><path d="M180 13v16m0 302v17M13 180h16m302 0h17M62 62l13 13m210 210 13 13M298 62l-13 13M75 285l-13 13" opacity=".55"/></g>
      <circle cx="180" cy="61" r="4" class="point"/><circle cx="180" cy="319" r="2.6" class="point secondary"/>
    </svg>
    <div class="orb-shadow"></div><div class="orb" data-tap="nav|alarm"></div><span class="orb-cap" data-tap="nav|alarm"></span>
  </div><div class="stage-wx"></div></div>`;

const CSS = `
.tt .body .lgrid.sgrid{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(4,minmax(0,1fr))}
.lmini.smn{flex-direction:row;align-items:center;gap:10px;cursor:default}
.tt .body .scard .lmini .ico{width:46px;height:46px;flex:none}.tt .body .scard .lmini .ico ha-icon{--mdc-icon-size:28px}
.tt .body .scard .lmini .nm{font-size:21px;line-height:1.1}.tt .body .scard .lmini .st{font-size:16px;margin-top:2px;white-space:nowrap}
.lmini.smn.safe .ico{background:#1d4d3e;color:#7ff0c8;box-shadow:none}
.lmini.smn.alert{background:linear-gradient(150deg,#5a1a1a,#2a1414 80%);border-color:#ff5a5a}.lmini.smn.alert .ico{background:#ff5a5a;color:#2a0606}
.lmini.smn.info .ico{color:#f6ab8e}

.tile.dimm.off,.tile.dimm.unav{cursor:pointer}
.tile.dimm.off .hd,.tile.dimm.unav .hd{flex:1;flex-direction:column;align-items:flex-start;justify-content:space-between}
.tt .body .tile.dimm.off .ico,.tt .body .tile.dimm.unav .ico{width:76px;height:76px}.tt .body .tile.dimm.off .ico ha-icon,.tt .body .tile.dimm.unav .ico ha-icon{--mdc-icon-size:48px}
.tt .body .tile.dimm.off .nm,.tt .body .tile.dimm.unav .nm{font-size:25px}.tt .body .tile.dimm.off .st,.tt .body .tile.dimm.unav .st{font-size:19px}
.tile.dimm.off .dvbtn,.tile.dimm.unav .dvbtn{position:absolute;right:0;top:0}

.qact.alltog i{font-style:normal;font-size:16px;font-weight:600;color:#b9c2c7}
.qact.alltog.on{background:linear-gradient(150deg,#4a3029,#241d21 80%);border-color:#f29a7c99;box-shadow:-6px -6px 14px #ffffff0b,8px 10px 20px #000000b3,0 0 24px #f29a7c33}
.qact.alltog.on i{color:#ffd9ca}

.dimm .hd{position:relative}
.dvbtn{margin-left:auto;flex:none;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 10px;border-radius:14px;cursor:pointer;
  background:#1d2128;box-shadow:inset 2px 3px 6px #0009,inset -2px -2px 5px #ffffff0a;border:1px solid transparent;color:#cdd3d7}
.dvbtn ha-icon{--mdc-icon-size:28px}.dvbtn span{font-size:13px;font-weight:700}
.dvbtn.on{background:linear-gradient(145deg,#4a3029,#2a2024);border-color:#f29a7c99;color:#ffd9ca;box-shadow:0 0 12px #f29a7c44}
.dvbtn.on ha-icon{color:#f6ab8e}

.phead{height:auto!important;min-height:84px;padding:10px 18px!important;gap:14px!important}
.ph-ico{width:60px;height:60px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;
  background:radial-gradient(circle at 35% 30%,#ffd2c0,#f29a7c 60%,#c4705a);color:#2a1510;box-shadow:0 0 16px #f29a7c55}
.ph-ico ha-icon{--mdc-icon-size:34px}
.ph-t{display:flex;flex-direction:column;min-width:0}
.ph-t b{font-size:34px;font-weight:800;line-height:1.05;color:#fff}
.ph-t span{font-size:19px;font-weight:600;color:#cdd3d7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ph-r{margin-left:auto;display:flex;align-items:center;gap:10px;flex:none}
.ph-r .chip{font-size:19px;padding:8px 14px}.ph-r .chip b{font-size:21px}
.ph-r .chip.okc{color:#7ff0c8;border-color:#2fd3a066}.ph-r .chip.okc ha-icon{color:#7ff0c8}
.ph-clock{font-size:40px;font-weight:300;color:#fff;letter-spacing:-1px;margin-left:6px}
.grp{background:linear-gradient(145deg,#272c35,#1a1e25);border:1px solid #ffffff14;box-shadow:-6px -6px 14px #ffffff0b,8px 10px 20px #000000b3,inset 0 1px 0 #ffffff14;border-radius:22px;padding:10px 12px 12px}
.grp .gt{padding:2px 4px 2px}
.grp .tile:not(.on){background:#1d2128!important;box-shadow:inset 3px 4px 8px #0009,inset -3px -3px 7px #ffffff0a!important;border-color:transparent!important}
.grp .tile.on{box-shadow:0 0 18px #f29a7c2e,inset 0 1px 0 #ffffff14!important}
.grp .gi{gap:10px}
.hcard.vert .hgrid{grid-template-columns:1fr!important;grid-template-rows:1fr 1fr!important}
.tt:not(.m) .body .hcard.vert .lmini .ico{width:54px;height:54px}.tt:not(.m) .body .hcard.vert .lmini .ico ha-icon{--mdc-icon-size:32px}.tt:not(.m) .body .hcard.vert .lmini .nm{font-size:24px}.tt:not(.m) .body .hcard.vert .lmini .st{font-size:18px}
.sggrid{flex:1;min-height:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
.smini{display:flex;flex-direction:column;justify-content:space-between;padding:10px 14px;border-radius:18px;min-width:0;
  background:#1d2128;box-shadow:inset 3px 4px 8px #0009,inset -3px -3px 7px #ffffff0a;border:1px solid transparent}
.smini .sh{display:flex;align-items:center;gap:8px;min-width:0}
.tt .body .smini .ico{width:38px;height:38px;flex:none}.tt .body .smini .ico ha-icon{--mdc-icon-size:22px}
.smini span{font-size:18px;font-weight:700;color:#e9edf0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.smini b{font-size:34px;font-weight:800;line-height:1.1}
.smini.good .ico{background:#1d4d3e;color:#7ff0c8;box-shadow:none}
.smini.warn{border-color:#f29a7c88}.smini.warn .ico{background:#f29a7c;color:#2a1510}
.smini.bad{border-color:#ff5a5a;background:linear-gradient(160deg,#5a1a1a,#2a1414)}.smini.bad .ico{background:#ff5a5a;color:#2a0606}

.srow{display:flex;align-items:center;gap:22px;min-width:0}
.stage-wx{display:flex;align-items:center;justify-content:flex-end;padding-right:24px}
.swx{display:flex;align-items:center;gap:14px;padding:10px 20px;border-radius:22px;cursor:pointer;
  background:linear-gradient(145deg,#272c35,#1d2128);border:1px solid #ffffff14;box-shadow:-3px -3px 8px #ffffff0a,4px 5px 12px #0009}
.swx ha-icon{--mdc-icon-size:72px;color:#f6ab8e}
.swx b{display:block;font-size:52px;font-weight:700;line-height:1;color:#fff}
.swx span{display:block;font-size:20px;font-weight:600;color:#e9edf0;margin-top:2px}
.swx em{display:flex;align-items:center;gap:5px;font-style:normal;font-size:17px;font-weight:700;color:#e9edf0;margin-top:5px;white-space:nowrap}
.swx em ha-icon{--mdc-icon-size:22px;color:#f6ab8e}.swx em ha-icon.dn{color:#ff9a52;margin-left:8px}
.swx i{display:block;font-style:normal;font-size:18px;font-weight:600;color:#cdd3d7;margin-top:4px;white-space:nowrap}

.pbar{height:8px;border-radius:4px;background:#2c323c;overflow:hidden}.pbar i{display:block;height:100%;background:linear-gradient(90deg,#8cc8ff,#f29a7c);border-radius:4px}
.cmini.pon{border-color:#f29a7c55}
.tt .body .btn.cb2.pwr-on{background:linear-gradient(145deg,#4a3029,#2a2024);border-color:#f29a7c99;color:#ffd9ca}
.tt .body .btn.cb2.pwr-on ha-icon{color:#f6ab8e}

.cmini{display:flex;flex-direction:column;justify-content:space-between;gap:6px;padding:8px 10px;border-radius:18px;min-width:0;min-height:0;overflow:hidden;
  background:#1d2128;box-shadow:inset 3px 4px 8px #0009,inset -3px -3px 7px #ffffff0a;border:1px solid transparent}
.cmini .ch{display:flex;align-items:center;gap:8px;min-width:0;cursor:pointer}
.cmini .lt{min-width:0}
.tt .body .ccard .cmini .ico{width:40px;height:40px;flex:none}.tt .body .ccard .cmini .ico ha-icon{--mdc-icon-size:25px}
.tt .body .ccard .cmini .nm{margin-top:0;font-size:19px;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tt .body .ccard .cmini .st{font-size:15px;margin-top:1px}
.cmini.blue{border-color:#8cc8ff55}.tt .body .cmini.blue .ico{background:#1d3a5c;color:#8cc8ff;box-shadow:none}
.cmini.moving .ico{animation:pulse 1.2s infinite}
.cbtns{display:flex;gap:6px}
.tt .body .btn.cb2{height:44px;flex:1;border-radius:12px;font-size:17px;font-weight:800;color:#fff}
.tt .body .btn.cb2.stp{flex:.7}.tt .body .btn.cb2 ha-icon{--mdc-icon-size:26px}
.tt:not(.m) .ccard .lhead{display:none}
.tt:not(.m) .body .ccard{padding:10px}

.tt .body .lgrid.hgrid{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:1fr}
.tt:not(.m) .hcard .lhead{display:none}
.tt:not(.m) .body .hcard{padding:10px}
.tt:not(.m) .body .hcard .lmini .ico{width:46px;height:46px}.tt:not(.m) .body .hcard .lmini .ico ha-icon{--mdc-icon-size:28px}
.tt:not(.m) .body .hcard .lmini .nm{font-size:21px}.tt:not(.m) .body .hcard .lmini .st{font-size:16px}
.lmini.fire{background:linear-gradient(150deg,#5a2a12,#2a1a12 80%);border-color:#ff8a3d99;box-shadow:0 0 18px #ff8a3d33,inset 0 1px 0 #ffffff14}
.lmini.fire .ico{background:radial-gradient(circle at 35% 30%,#ffd0a8,#ff8a3d 60%,#c4561a);color:#2a1206;box-shadow:0 0 14px #ff8a3d66}
.lhead h3 .burn{display:inline-flex;align-items:center;gap:4px;color:#ffab70}.lhead h3 .burn ha-icon{--mdc-icon-size:22px;color:#ff8a3d!important;animation:flick 1.2s ease-in-out infinite}

.lcard{display:flex;flex-direction:column;padding:12px 14px;gap:8px}
.lhead{display:flex;align-items:center;gap:10px}
.lhead h3{margin:0;font-size:24px}.lhead h3 span{font-size:19px;color:#f6ab8e;font-weight:600;margin-left:6px}
.lbtn{display:flex;align-items:center;gap:6px;padding:8px 14px;border-radius:14px;font-size:18px;font-weight:700;cursor:pointer;
  background:linear-gradient(145deg,#272c35,#1d2128);border:1px solid #ffffff14;box-shadow:-2px -2px 6px #ffffff0a,3px 4px 8px #0009}
.lbtn:first-of-type{margin-left:auto}.lbtn ha-icon{--mdc-icon-size:24px;color:#f6ab8e}
.lgrid{flex:1;min-height:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:10px}
.lmini{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:2px;padding:8px 12px;min-height:0;overflow:hidden;border-radius:18px;cursor:pointer;min-width:0;
  background:#1d2128;box-shadow:inset 3px 4px 8px #0009,inset -3px -3px 7px #ffffff0a;border:1px solid transparent;transition:transform .12s}
.tt .body .lcard .lmini .ico{width:40px;height:40px;flex:none}.tt .body .lcard .lmini .ico ha-icon{--mdc-icon-size:25px}
.lmini .lt{min-width:0;width:100%}
.tt .body .lcard .lmini .nm{margin-top:0;font-size:20px;line-height:1.1;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tt .body .lcard .lmini .st{font-size:15px;margin-top:0;line-height:1.15}
.lmini.on{background:linear-gradient(150deg,#4a3029,#241d21 80%);border-color:#f29a7c88;box-shadow:0 0 18px #f29a7c2e,inset 0 1px 0 #ffffff14}
.lmini.on .ico{background:radial-gradient(circle at 35% 30%,#ffd2c0,#f29a7c 60%,#c4705a);color:#2a1510;box-shadow:0 0 14px #f29a7c66}
.lmini.unav{opacity:.45}

.wxhero{flex:none;height:auto;min-height:270px;position:relative;display:grid;grid-template-columns:.9fr 1.1fr;border-radius:28px;overflow:hidden;
  background:linear-gradient(160deg,#2a3042,#191d24 70%);box-shadow:inset 8px 10px 22px #0009,inset -8px -9px 22px #ffffff0b;border:1px solid #ffffff0f}
.wxcopy{padding:16px 0 14px 30px;display:flex;flex-direction:column;justify-content:center;min-width:0}
.wxtemp{font-size:118px;font-weight:300;line-height:.95;letter-spacing:-5px;color:#fff}.wxtemp sup{font-size:60px;vertical-align:top;margin-left:4px}
.wxcond{font-size:34px;font-weight:600;color:#eef0f2;margin:2px 0 8px}
.wxscene{position:relative;min-width:0}
.wx-svg{position:absolute;right:0;bottom:0;width:100%;height:100%;stroke:#b9c2c7;stroke-width:2}
.wx-hill{stroke-opacity:.8}.wx-hill.b{stroke-opacity:.4}
.wx-house path,.wx-house rect{stroke:#d8dde1}
.wx-win{fill:#2c323c}.wx-win.lit{fill:#f29a7c;stroke:#ffd2c0;filter:drop-shadow(0 0 10px #f29a7c)}
.wx-cloud{animation:wxdrift linear infinite}.wx-cloud path{fill:#1f242d;stroke:#c9d0d4}
@keyframes wxdrift{0%{transform:translateX(-30px)}50%{transform:translateX(30px)}100%{transform:translateX(-30px)}}
.wx-sunrays{stroke:#f6ab8e;transform-box:fill-box;transform-origin:center;animation:orbit 50s linear infinite}.wx-sunrays circle{fill:#f29a7c33}
.wx-moon{fill:#e9edf033;stroke:#e9edf0}
.wx-star{fill:#fff;stroke:none;animation:twinkle 4s ease-in-out infinite}
.wx-tree.sway{animation:wxsway 3.2s ease-in-out infinite}
@keyframes wxsway{50%{transform:rotate(4deg)}}
.wx-wind path{stroke:#8cc8ff;stroke-opacity:.6;stroke-dasharray:60 400;animation:wxwind 3s linear infinite}
@keyframes wxwind{from{stroke-dashoffset:120}to{stroke-dashoffset:-340}}
.wx-rain line{stroke:#8cc8ff;stroke-opacity:.7;animation:wxrain 1.1s linear infinite}
@keyframes wxrain{from{transform:translateY(-40px);opacity:0}20%{opacity:1}to{transform:translateY(120px);opacity:0}}
.wx-fog path{stroke:#cdd3d7;stroke-opacity:.35;stroke-width:6;stroke-dasharray:40 18;animation:wxwind 9s linear infinite}
.wx-smoke circle{fill:#cdd3d722;stroke:#cdd3d7;stroke-opacity:.6;animation:wxsmoke 4s ease-in-out infinite}
.wx-smoke circle:nth-child(2){animation-delay:-1.3s}.wx-smoke circle:nth-child(3){animation-delay:-2.6s}
@keyframes wxsmoke{0%{transform:translateY(8px);opacity:0}40%{opacity:1}100%{transform:translateY(-22px);opacity:0}}
.wx-bolt{fill:#ffe08a;stroke:#ffe08a;opacity:0;animation:flash 6s infinite}
.pg-weather{gap:14px}
.wxtiles{flex:none;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:14px}
.wxt{padding:14px 18px;cursor:default}
.wxt .hd{display:flex;align-items:center;gap:12px}
.wxt .ico{width:52px;height:52px}.wxt .ico ha-icon{--mdc-icon-size:32px}
.wxt .nm{margin-top:0;font-size:22px}
.wxt .big{font-size:40px;font-weight:800;margin:8px 0 4px;white-space:nowrap}.wxt .big small{font-size:20px;color:#cdd3d7;font-weight:600}
.wxrow{display:flex;justify-content:space-between;font-size:18px;padding:3px 0;border-top:1px solid #ffffff12;color:#cdd3d7}.wxrow b{color:#fff}
.wxcomp{margin-left:auto;width:52px;height:52px;stroke:#b9c2c7;stroke-width:1.5;fill:none}.wxcomp .arr{fill:#f29a7c;stroke:#f29a7c}
.wxbottom{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:14px}
.wxhourly,.wxdays{display:flex;flex-direction:column;min-height:0}
.wxchart{width:100%;height:70px;flex:none}
.wxhours{display:grid;flex:1;min-height:0}
.wxh{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:2px;padding-top:4px;border-radius:14px}
.wxh.wxnow{background:#ffffff0d}
.wxh span{font-size:15px;color:#cdd3d7;font-weight:600}.wxh ha-icon{--mdc-icon-size:30px;color:#f6ab8e}
.wxh b{font-size:22px;font-weight:800}.wxh i{font-style:normal;font-size:13px;color:#8cc8ff}.wxh i.w{color:#9aa4aa}
.wxwait{flex:1;display:flex;align-items:center;justify-content:center;font-size:20px;color:#b9c2c7}
.wxd{display:flex;align-items:center;gap:12px;padding:7px 0;border-top:1px solid #ffffff12;font-size:21px}
.wxd .dn{width:62px;font-weight:700}.wxd ha-icon{--mdc-icon-size:30px;color:#f6ab8e}
.wxd .lo{width:40px;text-align:right;color:#b9c2c7}.wxd .hi{width:40px;font-weight:800}
.wxd .rng{flex:1;height:10px;border-radius:5px;background:#2c323c;position:relative}
.wxd .rng i{position:absolute;top:0;bottom:0;border-radius:5px;background:linear-gradient(90deg,#8cc8ff,#f29a7c)}

.thermo .tb .tgt{flex-direction:column;align-items:center;gap:6px}
.thermo .tb .tr{margin-top:0}
.gauge{position:relative;width:176px;height:176px;flex:none}
.gauge svg{width:100%;height:100%}
.gauge .gv{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.gauge .gv b{font-size:42px;font-weight:800;color:#fff;line-height:1}
.gauge .gv span{font-size:18px;color:#cdd3d7;font-weight:600}
.gauge.off{opacity:.45}
.flame{margin-left:auto;display:inline-flex;width:40px;height:40px;border-radius:50%;align-items:center;justify-content:center;background:radial-gradient(circle,#ff8a3d55,transparent 70%);animation:flick 1.2s ease-in-out infinite}
.flame ha-icon{--mdc-icon-size:30px;color:#ff8a3d!important}
@keyframes flick{50%{transform:scale(1.15);filter:brightness(1.3)}}

.body{flex:1;min-height:0;display:flex;flex-direction:column}
.tt:not(.m) .pg-home .tile{padding:12px 16px}
.tt:not(.m) .pg-home .ico{width:62px;height:62px}.tt:not(.m) .pg-home .ico ha-icon{--mdc-icon-size:38px}
.tt:not(.m) .pg-home .nm{font-size:24px}.tt:not(.m) .pg-home .st{font-size:18px;margin-top:2px}
.tt:not(.m) .pg-home .ctl .ico{width:56px;height:56px}.tt:not(.m) .pg-home .ctl .ico ha-icon{--mdc-icon-size:34px}
.tt:not(.m) .pg-home .ctl .nm{font-size:21px}.tt:not(.m) .pg-home .ctl .st{font-size:17px}
.tt:not(.m) .pg-home .btn{height:50px}.tt:not(.m) .pg-home .btn ha-icon{--mdc-icon-size:32px}
.tt:not(.m) .pg-home .recent .ev{padding:4px 0}
.stage{--orb-hue:30;--orb-tempo:6s;flex:none;height:auto;min-height:228px;position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1fr) 300px minmax(0,auto);border-radius:28px;overflow:hidden;
  background:linear-gradient(145deg,#191d24,#242932);box-shadow:inset 8px 10px 22px #0009,inset -8px -9px 22px #ffffff0b;border:1px solid #ffffff0f}
.stage-copy{padding:16px 0 18px 30px;display:flex;flex-direction:column;justify-content:center;min-width:0}
.sdate2{font-size:17px;font-weight:600;letter-spacing:.12em;color:#c9d0d4;display:flex;align-items:center;gap:10px}
.sdate2::before{content:'';width:22px;height:2px;background:#f29a7c;border-radius:2px}
.clock{font-size:92px;font-weight:300;line-height:.95;letter-spacing:-4px;color:#fff;margin-top:2px}
.greet{font-size:30px;font-weight:500;color:#eef0f2;margin:2px 0 8px;letter-spacing:-.5px}.greet b{color:#f6ab8e;font-weight:700}
.chips{display:flex;flex-wrap:nowrap;gap:8px;margin-top:8px;overflow:hidden}
.chip{display:inline-flex;align-items:center;gap:7px;padding:7px 13px;border-radius:14px;font-size:19px;font-weight:600;color:#eef0f2;white-space:nowrap;cursor:pointer;
  background:linear-gradient(145deg,#272c35,#1d2128);border:1px solid #ffffff14;box-shadow:-2px -2px 6px #ffffff0a,3px 4px 8px #0009}
.chip ha-icon{--mdc-icon-size:24px;color:#f6ab8e}
.chip b{font-weight:800}.chip i{font-style:normal;color:#b9c2c7;margin-left:5px}
.chip.warm{color:#ffd9ca;border-color:#f29a7c66}
.chip.bad{background:#4a1515;border-color:#ff5a5a;color:#ffd0d0;animation:blink 1.4s infinite}.chip.bad ha-icon{color:#ff8a8a}
.chip.sun2{cursor:default}.chip.sun2.dn ha-icon{color:#ff9a52}
.orb-zone{position:relative;display:grid;place-items:center;isolation:isolate;margin-right:6px}
.orbit{position:absolute;width:270px;aspect-ratio:1;pointer-events:none;overflow:visible;color:#a8b1b5;opacity:.5;transform:rotate(-14deg)}
.orbit .track{stroke-dasharray:3 5;opacity:.62}
.orbit .point{fill:#f29a7c;stroke:none;transform-origin:180px 180px;animation:orbit 28s linear infinite;filter:drop-shadow(0 0 5px #f29a7c)}
.orbit .point.secondary{animation-direction:reverse;animation-duration:45s}
.ring-cal{transform-origin:180px 180px;animation:orbit 88s linear infinite}
.orbit-halo{position:absolute;width:270px;aspect-ratio:1;border-radius:50%;pointer-events:none;z-index:-1;
  background:radial-gradient(ellipse,hsl(var(--orb-hue) 78% 63% / .32) 0,transparent 64%);animation:halo var(--orb-tempo) ease-in-out infinite;transition:background 1.2s}
.orb-shadow{position:absolute;left:50%;top:70%;width:110px;height:18px;transform:translateX(-50%);background:radial-gradient(closest-side,#000c,transparent);filter:blur(4px);animation:contact var(--orb-tempo) ease-in-out infinite;pointer-events:none}
.orb{position:relative;z-index:2;width:140px;margin-bottom:22px;aspect-ratio:1;border-radius:50%;cursor:pointer;
  background:radial-gradient(ellipse at 34% 23%,#f7f8ffe8,transparent 28%),radial-gradient(ellipse at 73% 78%,hsl(var(--orb-hue) 75% 70% / .5),transparent 41%),radial-gradient(circle at 35% 29%,hsl(var(--orb-hue) 29% 83%),hsl(var(--orb-hue) 18% 49%) 54%,hsl(var(--orb-hue) 19% 28%) 88%);
  box-shadow:inset -13px -15px 30px #070c17a8,inset 9px 10px 15px #fff4,0 28px 38px -21px #000;transition:background 1.2s,filter .5s;animation:float var(--orb-tempo) ease-in-out infinite}
.orb::before,.orb::after{content:'';position:absolute;border-radius:50%;pointer-events:none;border:1px solid transparent}
.orb::before{inset:6% 10% 16% 6%;border-top-color:#fff9;border-left-color:#fff4;transform:rotate(-14deg)}
.orb::after{inset:8% 4% 2% 20%;border-bottom-color:#ffead777;border-right-color:#e8e5d850;transform:rotate(15deg)}
.orb-cap{position:absolute;bottom:12px;left:0;right:0;text-align:center;font-size:20px;font-weight:700;letter-spacing:.04em;color:#e9edf0;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 8px}
.stage[data-mood=alert] .orb{outline:2px solid #ff5a5a;outline-offset:12px}
.stage[data-mood=alert] .orb-cap{color:#ff9a90}
.stage[data-mood=night] .orb{filter:brightness(.82) saturate(.7)}
@keyframes orbit{to{transform:rotate(360deg)}}
@keyframes float{50%{translate:0 -7px}}
@keyframes contact{50%{scale:.82;opacity:.6}}
@keyframes halo{50%{scale:1.07;opacity:.73}}
.top{background:linear-gradient(145deg,#191d24,#242932)!important;box-shadow:inset 6px 8px 18px #0009,inset -6px -7px 18px #ffffff0b!important}

.camgrid{position:relative;flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:14px}
.cam{position:relative;border-radius:22px;overflow:hidden;background:#000;border:1px solid #ffffff17;box-shadow:0 4px 14px rgba(0,0,0,.6);cursor:pointer}
.cam img,.camfull img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000}
.camfull img{object-fit:contain}
img.nopic{opacity:.25}
.cn{position:absolute;left:14px;bottom:14px;display:flex;align-items:center;gap:8px;padding:8px 16px;border-radius:14px;background:rgba(0,0,0,.6);font-size:24px;font-weight:700;color:#fff}
.cn ha-icon{--mdc-icon-size:28px;color:#f6ab8e}
.cn.big{font-size:30px;padding:10px 20px}
.cb{position:absolute;right:14px;top:14px;display:flex;align-items:center;gap:6px;padding:8px 14px;border-radius:14px;font-size:21px;font-weight:800}
.cb ha-icon{--mdc-icon-size:26px}
.cb.person{background:#c62828;color:#fff;animation:blink 1.4s infinite}
.cb.motion{background:#f29a7c;color:#2a1510}
.camfull{position:absolute;inset:0;z-index:5;border-radius:22px;overflow:hidden;background:#000;border:2px solid #f29a7c;cursor:pointer}
.camclose{position:absolute;right:16px;bottom:16px;width:72px;height:72px;border-radius:50%;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center}
.camclose ha-icon{--mdc-icon-size:44px;color:#fff}
.camfull .cb{right:16px;top:16px}
.campause{position:absolute;inset:0;z-index:6;border-radius:22px;background:rgba(10,9,8,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;cursor:pointer;font-size:28px;font-weight:700;color:#e9edf0}
.campause ha-icon{--mdc-icon-size:96px;color:#f6ab8e}
.tab{height:82px}.tab ha-icon{--mdc-icon-size:42px}


.saver{position:relative;overflow:hidden}
.scontent{position:relative;z-index:1;flex:1;display:flex;flex-direction:column;min-height:0}
.amb{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.amb i{position:absolute;display:block;will-change:transform,opacity}
.saver.night .amb{display:none}
.tint{inset:0;background:linear-gradient(180deg,#0b1a2e 0%,#05080f 70%,#000 100%);opacity:.9}
.cloud{left:0;width:var(--w);height:calc(var(--w) * .42);border-radius:50%;opacity:var(--o);
  background:radial-gradient(ellipse at 40% 55%,rgba(120,130,150,.55) 0%,rgba(80,90,110,.25) 45%,transparent 70%);
  animation:cloudmove linear infinite}
@keyframes cloudmove{from{transform:translate3d(-65vw,0,0)}to{transform:translate3d(110vw,0,0)}}
.bead{width:var(--s);height:calc(var(--s) * var(--h));opacity:.9;
  background:
    radial-gradient(circle at 32% 26%,rgba(255,255,255,.95) 0 7%,rgba(255,255,255,0) 12%),
    radial-gradient(ellipse 70% 45% at 50% 82%,rgba(210,230,255,.45) 0%,rgba(210,230,255,0) 70%),
    radial-gradient(ellipse at 50% 45%,rgba(140,170,210,.06) 0 52%,rgba(0,0,0,.42) 76%,rgba(0,0,0,0) 82%);
  box-shadow:0 1px 0 rgba(255,255,255,.18),inset 0 -1px 1px rgba(255,255,255,.3),inset 0 2px 3px rgba(0,0,0,.45)}
.drop{top:-40px;width:var(--s);height:calc(var(--s) * 1.35);border-radius:50% 50% 47% 47%/64% 64% 40% 40%;opacity:.95;
  background:
    radial-gradient(circle at 34% 30%,rgba(255,255,255,.95) 0 6%,rgba(255,255,255,0) 11%),
    radial-gradient(ellipse 70% 40% at 50% 84%,rgba(210,230,255,.5) 0%,rgba(210,230,255,0) 70%),
    radial-gradient(ellipse at 50% 45%,rgba(140,170,210,.06) 0 52%,rgba(0,0,0,.45) 76%,rgba(0,0,0,0) 82%);
  box-shadow:0 1px 0 rgba(255,255,255,.2),inset 0 -1px 1px rgba(255,255,255,.35),inset 0 3px 4px rgba(0,0,0,.45);
  animation:dropfall cubic-bezier(.55,0,.75,.6) infinite}
.drop::after{content:'';position:absolute;left:38%;bottom:92%;width:24%;height:200px;border-radius:40%;
  background:linear-gradient(0deg,rgba(200,225,255,.22),rgba(200,225,255,.06) 60%,transparent)}
@keyframes dropfall{0%{transform:translate3d(0,0,0);opacity:0}6%{opacity:.95}100%{transform:translate3d(0,115vh,0);opacity:.7}}
.flash{inset:0;background:#cfd8ff;opacity:0;animation:flash 13s infinite}
@keyframes flash{0%,91%,95%,100%{opacity:0}92%{opacity:.18}93%{opacity:.04}94%{opacity:.14}}
.sunglow{right:-12vw;top:-18vw;width:55vw;height:55vw;border-radius:50%;
  background:radial-gradient(circle,rgba(255,196,107,.35) 0%,rgba(255,160,70,.14) 35%,transparent 68%);animation:breathe 9s ease-in-out infinite}
@keyframes breathe{50%{transform:scale(1.08);opacity:.75}}
.star{width:var(--s);height:var(--s);border-radius:50%;background:#fff;box-shadow:0 0 6px rgba(255,255,255,.7);animation:twinkle ease-in-out infinite}
@keyframes twinkle{0%,100%{opacity:.15}50%{opacity:.9}}
.saver .sbar{background:rgba(20,17,15,.72)}

.saver{flex:1;display:flex;flex-direction:column;background:#000;padding:34px 44px 30px;color:#fff;transition:color 1s}
.sgreet{font-size:46px;font-weight:500;color:#dde2e6}.sgreet b{color:#f6ab8e;font-weight:700}
.smid{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center}
.sclock{font-size:300px;font-weight:300;line-height:.9;letter-spacing:-10px}
.sdate{font-size:46px;font-weight:500;color:#dde2e6;margin-top:14px}
.sbar{display:flex;align-items:center;justify-content:space-between;gap:28px;padding:20px 30px;border-radius:26px;background:#171b21;border:1px solid #ffffff12}
.snow{display:flex;align-items:center;gap:16px}
.snow ha-icon{--mdc-icon-size:84px;color:#f6ab8e}
.snow b{display:block;font-size:64px;font-weight:700;line-height:1}
.snow span{display:block;font-size:28px;color:#dde2e6;font-weight:500}
.ssep{width:1px;height:90px;background:#ffffff1c}
.sdays{display:flex;gap:40px}
.sd{display:flex;flex-direction:column;align-items:center;gap:4px}
.sd b{font-size:28px;font-weight:700;color:#e9edf0}
.sd ha-icon{--mdc-icon-size:56px;color:#f6ab8e}
.sd span{font-size:34px;font-weight:700;white-space:nowrap}
.sd i{font-style:normal;font-size:28px;color:#b9c2c7;font-weight:500;margin-left:8px}
.ssun{display:flex;flex-direction:column;gap:8px;font-size:34px;font-weight:700}
.ssun div{display:flex;align-items:center;gap:10px}
.ssun ha-icon{--mdc-icon-size:42px}.ssun .up{color:#f6ab8e}.ssun .down{color:#ff9a52}
.saver.night{color:#5f686e}
.saver.night .sgreet,.saver.night .sdate,.saver.night .snow span,.saver.night .sd b,.saver.night .sd i{color:#525a60}
.saver.night .sgreet b,.saver.night ha-icon{color:#7a4a3c!important}
.saver.night .sbar{background:#000;border-color:#1a1e25}

.grp{display:flex;flex-direction:column;min-height:0;gap:6px}
.gt{font-size:17px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#f6ab8e;padding-left:6px}
.gi{flex:1;min-height:0;display:grid;gap:14px}
.tile.dimm{padding:14px 16px}
.dimm .hd{display:flex;gap:12px;align-items:center;min-width:0;cursor:pointer}
.dimm .hd>div:last-child{min-width:0}
.dimm .ico{width:64px;height:64px}.dimm .ico ha-icon{--mdc-icon-size:40px}
.dimm .nm{margin-top:0;font-size:22px}.dimm .st{font-size:18px}
.slider{position:relative;margin-top:auto;height:52px;border-radius:14px;background:#2c323c;border:1px solid #ffffff1f;overflow:hidden;touch-action:none;cursor:pointer}
.slider .fill{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#c4705a,#f29a7c);transition:width .15s}
.slider .val{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:21px;font-weight:700;color:#fff;text-shadow:0 1px 3px #000}
.acts{flex:1;display:grid;grid-template-columns:1.4fr repeat(3,minmax(0,1fr));gap:14px;min-height:0}
.qact{border-radius:22px;background:linear-gradient(145deg,#272c35,#1a1e25);border:1px solid #ffffff14;box-shadow:-6px -6px 14px #ffffff0b,8px 10px 20px #000000b3,inset 0 1px 0 #ffffff14;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font-size:21px;font-weight:700;cursor:pointer;text-align:center;padding:8px}
.qact ha-icon{--mdc-icon-size:48px;color:#f6ab8e}
.qact.pressed{background:#412e2c}
.keypad{display:flex;flex-direction:column;gap:12px;padding:16px}
.disp{flex:none;height:68px;border-radius:16px;background:#101318;border:1px solid #ffffff17;display:flex;align-items:center;justify-content:center;font-size:24px}
.disp .dots{font-size:34px;letter-spacing:12px;color:#fff}.disp .hint{color:#b9c2c7}.disp .err{color:#ff8a8a;font-weight:700}
.keys{flex:1;min-height:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(4,1fr);gap:10px}
.key{border-radius:16px;background:#2c323c;border:1px solid #ffffff1f;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:700;cursor:pointer;color:#fff}
.key.fn{color:#f6ab8e;font-size:32px}.key ha-icon{--mdc-icon-size:38px}
.key.pressed{background:#f29a7c;color:#2a1510;transform:scale(.93)!important}
.ad{flex:none;display:grid;grid-template-columns:1fr 1fr;gap:10px;height:76px}
.abtn{border-radius:16px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:28px;font-weight:800;cursor:pointer}
.abtn ha-icon{--mdc-icon-size:36px}
.abtn.arm{background:#4a2a20;border:2px solid #f29a7c;color:#ffc9b3}
.abtn.dis{background:#123329;border:2px solid #2fd3a0;color:#7ff0c8}
.status .hd{display:flex;gap:18px;align-items:center;height:100%}
.status .ico{width:96px;height:96px}.status .ico ha-icon{--mdc-icon-size:60px}
.nm.xl{margin-top:0;font-size:38px;font-weight:800}
.tile.alert-soft{border-color:#ff5a5a}.tile.alert-soft .ico{background:#ff5a5a;color:#2a0606}
.tile.on-soft{border-color:#f29a7c}
.gbtn{gap:10px;font-size:22px;font-weight:800}
.btnval{flex:1.2;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800}
.stat .hd{display:flex;gap:12px;align-items:center;min-width:0}
.stat .ico{width:58px;height:58px}.stat .ico ha-icon{--mdc-icon-size:36px}
.stat .nm{margin-top:0;font-size:20px;white-space:normal;line-height:1.15}
.stat .big{margin-top:auto;font-size:40px;font-weight:800;line-height:1.05;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.stat .big i{display:block;font-style:normal;font-size:18px;font-weight:500;color:#dde2e6;margin-top:4px}
.stat.good .ico{background:#1d4d3e;color:#7ff0c8}
.stat.warn{border-color:#f29a7c}.stat.warn .ico{background:#f29a7c;color:#2a1510}
.stat.bad{border-color:#ff5a5a;background:linear-gradient(160deg,#5a1a1a,#2a1414)}.stat.bad .ico{background:#ff5a5a;color:#2a0606}
.stat.c-amber .ico{color:#f6ab8e}.stat.c-amber .big{color:#f6ab8e}
.stat.c-blue .ico{color:#8cc8ff}.stat.c-blue .big{color:#8cc8ff}
.stat.c-teal .ico{color:#7ff0c8}.stat.c-teal .big{color:#7ff0c8}
.stat.c-orange .ico{color:#ffab70}.stat.c-orange .big{color:#ffab70}
.stat.c-sky .ico{color:#b9dcff}.stat.c-sky .big{color:#fff}
.thermo{display:flex;flex-direction:column;padding:16px 22px}
.thermo .tb{flex:1;display:flex;align-items:center;justify-content:space-around;gap:12px;min-width:0}
.thermo .cur,.thermo .tgt{display:flex;flex-direction:column;align-items:center}
.thermo span{font-size:20px;color:#dde2e6;font-weight:600}
.thermo .cur b{font-size:76px;font-weight:800;line-height:1.05}
.thermo .cur i{font-style:normal;font-size:19px;color:#8cc8ff;font-weight:600}
.thermo .tr{display:flex;align-items:center;gap:12px;margin-top:8px}
.thermo .tv{font-size:60px;font-weight:800;color:#f6ab8e;line-height:1.05}
.btn.bigb{flex:none;width:84px;height:64px;border-radius:18px}.btn.bigb ha-icon{--mdc-icon-size:42px}
.thermo .tf{font-size:20px;font-weight:600;color:#dde2e6;text-align:center}
.thermo.off .tv{color:#808a90}.thermo.burn{border-color:#ff8a3d}
.egrid{flex:1;min-height:0;display:flex;flex-direction:column;gap:14px}
.scene{flex:1;min-height:0;position:relative;border-radius:22px;overflow:hidden;border:1px solid #ffffff17;background:#1a1e25}
.sc{position:absolute;left:0;right:0;top:50%;transform:translateY(-58%);aspect-ratio:1600/820}
.sc img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.lbls{position:absolute;left:12px;right:12px;bottom:12px;display:grid;grid-template-columns:repeat(5,1fr);gap:12px}
.lbl{background:rgba(16,14,12,.82);border:1px solid #ffffff17;border-radius:16px;padding:10px 14px;backdrop-filter:blur(4px)}
.lbl small{display:block;font-size:17px;font-weight:600;color:#e9edf0}
.lbl b{display:block;font-size:34px;font-weight:800;line-height:1.1}
.lbl i{display:block;font-style:normal;font-size:15px;color:#cdd3d7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lbl.amber b{color:#f6ab8e}.lbl.blue b{color:#8cc8ff}.lbl.teal b{color:#7ff0c8}.lbl.sky b{color:#b9dcff}.lbl.orange b{color:#ffab70}
.erow{flex:none;height:150px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px}
.erow .stat .big{font-size:34px}
.bats{display:flex;flex-direction:column}
.bl{flex:1;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:min-content;gap:6px 26px;align-content:center}
.bat{display:flex;align-items:center;gap:12px;font-size:19px}
.bat span{width:170px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bat .bar{flex:1;height:14px;border-radius:7px;background:#2c323c;overflow:hidden}
.bat .bar div{height:100%}.bat .bar .good{background:#2fd3a0}.bat .bar .warn{background:#f29a7c}.bat .bar .bad{background:#ff5a5a}
.bat b{width:52px;text-align:right}

:host{display:block}
*{box-sizing:border-box;margin:0}
.tt{display:flex;width:100%;height:100vh;min-height:560px;overflow:hidden;color:#fff;
  font-family:Roboto,"Segoe UI",system-ui,sans-serif;background:#15181e;
  -webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
ha-icon{display:inline-flex}
.rail{width:104px;flex:none;padding:12px 8px;display:flex;flex-direction:column;gap:8px;background:#15181e;border-right:1px solid #ffffff10}
.tab{width:88px;height:98px;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#dde2e6;font-size:17px;font-weight:700;cursor:pointer;transition:transform .12s}
.tab ha-icon{--mdc-icon-size:46px}
.tab.act{background:#412e2c;color:#f6ab8e;box-shadow:inset 0 0 0 2px #f29a7c}
main{flex:1;min-width:0;padding:14px 20px;display:flex;flex-direction:column;gap:14px}
.top{flex:none;height:124px;border-radius:22px;background:linear-gradient(145deg,#272c35,#1a1e25);border:1px solid #ffffff14;box-shadow:-6px -6px 14px #ffffff0b,8px 10px 20px #000000b3,inset 0 1px 0 #ffffff14;display:flex;align-items:center;padding:0 22px;gap:20px;overflow:hidden}
.time b{display:block;font-size:76px;font-weight:700;letter-spacing:-2px;line-height:1}
.time span{display:block;font-size:21px;color:#dde2e6;margin-top:6px;font-weight:500;white-space:nowrap}
.sep{width:1px;height:62px;background:#ffffff1f;flex:none}
.now{display:flex;align-items:center;gap:12px}
.now ha-icon{--mdc-icon-size:64px;color:#f6ab8e}
.now b{display:block;font-size:52px;font-weight:700;line-height:1}
.now span{display:block;font-size:21px;color:#dde2e6;font-weight:500;white-space:nowrap}
.days{display:flex;gap:12px}
.day{display:flex;flex-direction:column;align-items:center;font-size:20px;gap:2px;min-width:70px}
.day b{font-weight:600;color:#e9edf0}
.day ha-icon{--mdc-icon-size:38px;color:#f6ab8e}
.day span{font-size:23px;font-weight:700;white-space:nowrap}
.day i{font-style:normal;color:#b9c2c7;font-weight:500;margin-left:6px}
.sun{display:flex;flex-direction:column;gap:6px}
.sun div{display:flex;align-items:center;gap:10px}
.sun ha-icon{--mdc-icon-size:36px}
.sun .up{color:#f6ab8e}.sun .down{color:#ff9a52}
.sun b{font-size:26px;font-weight:700}
.pill{margin-left:auto;display:flex;align-items:center;gap:10px;padding:14px 20px;border-radius:18px;font-size:24px;font-weight:700;white-space:nowrap;min-width:0;max-width:340px;overflow:hidden;text-overflow:ellipsis;flex-shrink:1}
.pill ha-icon{flex:none}
.pill span{overflow:hidden;text-overflow:ellipsis}
.pill ha-icon{--mdc-icon-size:34px}
.pill.ok{background:#123329;border:1px solid #2fd3a0;color:#7ff0c8}
.pill.bad{font-size:22px;padding:14px 16px;background:#4a1515;border:1px solid #ff5a5a;color:#ffd0d0;animation:blink 1.4s infinite}
@keyframes blink{50%{background:#7a1f1f}}
.grid{flex:1;min-height:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));gap:14px}
.tt:not(.m) .grid.g6{grid-template-columns:repeat(6,minmax(0,1fr))}
.tt.lite *,.tt.lite *::before,.tt.lite *::after{animation:none!important;transition:none!important}
.tt.lite .chip.bad{animation:blink 1.4s infinite!important}
.tt.lite .drop,.tt.lite .bead,.tt.lite .star,.tt.lite .flash,.tt.lite .orbit .point,.tt.lite .orbit-halo{display:none!important}
.tt:not(.m) .g6 .tile.dimm.on .ico{width:52px;height:52px}.tt:not(.m) .g6 .tile.dimm.on .ico ha-icon{--mdc-icon-size:32px}.tt:not(.m) .g6 .dimm .hd{gap:6px}.tt:not(.m) .g6 .tile.dimm.on{padding:12px}.tt:not(.m) .g6 .tile.dimm.on .nm{font-size:22px}
.tt:not(.m) .body .lcard .lgrid.l5{grid-template-columns:repeat(5,minmax(0,1fr))}
.tile,.card{border-radius:22px;background:linear-gradient(145deg,#272c35,#1a1e25);border:1px solid #ffffff14;box-shadow:-6px -6px 14px #ffffff0b,8px 10px 20px #000000b3,inset 0 1px 0 #ffffff14;min-height:0;overflow:hidden}
.tile{padding:16px 18px;display:flex;flex-direction:column;cursor:pointer;transition:transform .12s,box-shadow .12s}
.ico{width:76px;height:76px;flex:none;border-radius:50%;background:#1d2128;box-shadow:inset 4px 5px 10px #000000a6,inset -3px -3px 8px #ffffff0d;display:flex;align-items:center;justify-content:center;color:#d8dde1}
.ico ha-icon{--mdc-icon-size:48px}
.nm{margin-top:auto;font-size:25px;font-weight:700;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.st{font-size:19px;color:#dde2e6;margin-top:4px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile.on{background:linear-gradient(150deg,#4a3029,#241d21 75%);border-color:#f29a7c99;box-shadow:-6px -6px 14px #ffffff0b,8px 10px 20px #000000b3,0 0 24px #f29a7c33,inset 0 1px 0 #ffffff1a}
.tile.on .ico{background:radial-gradient(circle at 35% 30%,#ffd2c0,#f29a7c 60%,#c4705a);color:#2a1510;box-shadow:0 0 18px #f29a7c66}
.tile.fire{background:linear-gradient(160deg,#5a2a12,#2a1a12);border-color:#ff8a3d}
.tile.fire .ico{background:#ff8a3d;color:#2a1206}
.tile.safe .ico{background:#1d4d3e;color:#7ff0c8}
.tile.armed{border-color:#f29a7c}.tile.armed .ico{background:#f29a7c;color:#2a1510}
.tile.alert{background:linear-gradient(160deg,#6a1a1a,#2a1414);border-color:#ff5a5a;animation:blink 1.4s infinite}
.tile.alert .ico{background:#ff5a5a;color:#2a0606}
.tile.unav{opacity:.55}
.tile.blue .ico{background:#1d3a5c;color:#8cc8ff}
.ctl .hd{display:flex;gap:12px;align-items:center;min-width:0}
.ctl .hd>div:last-child{min-width:0}
.ctl .ico{width:70px;height:70px}.ctl .ico ha-icon{--mdc-icon-size:44px}
.ctl .nm{margin-top:0;font-size:22px;white-space:normal}
.ctl .st{font-size:18px}
.ctl.moving .ico{animation:pulse 1.2s infinite}
@keyframes pulse{50%{transform:scale(.92)}}
.btns{margin-top:auto;display:flex;gap:8px}
.btn{flex:1;height:62px;border-radius:16px;background:#2c323c;border:1px solid #ffffff1f;display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;transition:transform .1s,background .1s}
.btn ha-icon{--mdc-icon-size:38px}
.pressed{transform:scale(.96)!important;box-shadow:inset 5px 6px 12px #000000b3,inset -4px -4px 10px #ffffff0d,0 0 0 2px #f29a7c!important}
.btn.pressed{background:#f29a7c;color:#2a1510}
.tab.pressed{box-shadow:0 0 0 3px #f29a7c!important}
.card{padding:14px 20px}
.card h3{font-size:21px;display:flex;gap:10px;align-items:center;margin-bottom:6px;color:#f1f3f5}
.card h3 ha-icon{--mdc-icon-size:28px;color:#f6ab8e}
.ev{display:flex;gap:18px;font-size:20px;padding:6px 0;border-top:1px solid #ffffff17;white-space:nowrap;overflow:hidden}
.ev b{color:#f6ab8e;min-width:62px}.ev b i{font-style:normal;font-size:14px;color:#b9c2c7;margin-left:4px}
.ev span{overflow:hidden;text-overflow:ellipsis}
.dim{color:#b9c2c7}
.soon{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;border-radius:22px;background:linear-gradient(145deg,#272c35,#1a1e25);border:1px solid #ffffff17;color:#dde2e6}
.oldbtn{margin-top:14px;padding:18px 28px;border-radius:18px;background:#412e2c;border:2px solid #f29a7c;color:#f6ab8e;font-size:22px;font-weight:700;cursor:pointer}
.soon ha-icon{--mdc-icon-size:72px;color:#f6ab8e}.soon b{font-size:34px;text-transform:capitalize}.soon span{font-size:22px}

.top>.time,.top>.now,.top>.days,.top>.sun,.top>.sep{flex:none}
.top .day{min-width:64px}
@media (max-width:1240px){
  .tt:not(.m) .top{gap:14px;padding:0 16px}
  .tt:not(.m) .time b{font-size:66px}.tt:not(.m) .time span{font-size:19px}
  .tt:not(.m) .now ha-icon{--mdc-icon-size:54px}.tt:not(.m) .now b{font-size:44px}
  .tt:not(.m) .top .days{gap:8px}.tt:not(.m) .top .days .day:nth-child(3){display:none}
  .tt:not(.m) .sun b{font-size:24px}
  .tt:not(.m) .pill{padding:12px 14px;font-size:22px}
}
@media (max-width:1060px){
  .tt:not(.m) .now span{display:none}
  .tt:not(.m) .pill span{display:none}
  .tt:not(.m) .top .days .day:nth-child(2){display:none}
}

`;

const MCSS = `
.m .phead{min-height:64px;padding:8px 12px!important;gap:10px!important}
.m .ph-ico{width:44px;height:44px}.m .ph-ico ha-icon{--mdc-icon-size:26px}
.m .ph-t b{font-size:24px}.m .ph-t span{font-size:14px}
.m .ph-r .chip:not(.bad){display:none}.m .ph-clock{font-size:26px}
.m .sggrid{grid-template-columns:1fr 1fr}
.m .smini b{font-size:26px}
.m .body .smini .ico{width:32px;height:32px}.m .body .smini .ico ha-icon{--mdc-icon-size:19px}.m .smini span{font-size:15px}
.m .grp .gi{grid-template-columns:1fr 1fr!important}

.m .lcard{padding:12px}
.m .lhead{flex-wrap:wrap}.m .lhead h3{width:100%}
.m .lbtn:first-of-type{margin-left:0}.m .lbtn{flex:1;justify-content:center}
.m .lgrid{grid-template-columns:1fr 1fr;grid-template-rows:none;grid-auto-rows:auto}
.m .body .lgrid.hgrid{grid-template-rows:none}
.m .lmini{flex-direction:row;align-items:center;justify-content:flex-start;padding:10px}
.m .body .lcard .lmini .ico{width:44px;height:44px;flex:none}.m .body .lcard .lmini .ico ha-icon{--mdc-icon-size:26px}
.m .lmini .lt{min-width:0;width:100%}.m .body .lcard .lmini .nm{font-size:18px}.m .body .lcard .lmini .st{font-size:14px}

.m .wxhero{height:auto;grid-template-columns:1fr;border-radius:22px}
.m .wxcopy{padding:14px 16px 4px}.m .wxtemp{font-size:76px}.m .wxtemp sup{font-size:38px}.m .wxcond{font-size:24px}
.m .wxscene{height:150px}
.wxscene{min-height:240px}
.m .wxtiles{grid-template-columns:1fr 1fr}
.m .wxt{aspect-ratio:auto!important;padding:12px 14px}
.m .wxt .ico{width:40px;height:40px}.m .wxt .ico ha-icon{--mdc-icon-size:24px}.m .wxcomp{width:40px;height:40px}
.m .wxt .big{font-size:30px}.m .wxt .nm{font-size:18px}.m .wxrow{font-size:15px}
.m .wxbottom{grid-template-columns:1fr}
.m .wxhourly{overflow-x:auto}.m .wxhours{min-width:640px}.m .wxchart{min-width:640px}
.m .wxd{font-size:18px}

.m .stage{height:auto;grid-template-columns:1fr 120px;border-radius:22px}
.m .stage-wx{grid-column:1/-1;justify-content:flex-start;padding:0 16px 14px}
.m .stage-copy{padding:14px 0 14px 16px}
.m .sdate2{font-size:13px}.m .clock{font-size:60px;letter-spacing:-2px}
.m .greet{font-size:22px;margin:2px 0 6px}
.m .chip{font-size:16px;padding:6px 10px}.m .chip ha-icon{--mdc-icon-size:20px}
.m .chips{flex-wrap:wrap;gap:6px}
.m .srow{flex-wrap:wrap;gap:6px}.m .greet{font-size:20px}
.m .swx{padding:6px 12px;gap:8px;margin:2px 0 4px;}.m .swx ha-icon{--mdc-icon-size:40px}.m .swx b{font-size:28px}.m .swx span,.m .swx i,.m .swx em{font-size:13px}.m .swx em ha-icon{--mdc-icon-size:16px}
.m .chip{font-size:15px;padding:5px 9px}
.m .chips .dchip:nth-child(n+3){display:none}
.m .gauge{width:150px;height:150px}.m .gauge .gv b{font-size:34px}
.m .chip.sun2{display:none}
.m .orbit,.m .orbit-halo{width:150px}.m .orb{width:72px}.m .orb-shadow{width:52px;height:10px}
.m .orb-cap{font-size:12px;bottom:6px}
.m .body{flex:none}

.tt.m{flex-direction:column}
.m .rail{order:2;width:100%;height:78px;flex-direction:row;justify-content:space-around;padding:6px 4px calc(6px + env(safe-area-inset-bottom));border-right:none;border-top:1px solid #ffffff1c;gap:2px}
.m .tab{width:auto;flex:1;height:64px;gap:2px;font-size:13px;border-radius:14px}
.m .tab ha-icon{--mdc-icon-size:30px}
.m main{order:1;flex:1;min-height:0;overflow-y:auto;padding:10px 12px 16px;gap:12px;-webkit-overflow-scrolling:touch}
.m .top{height:auto;flex-wrap:wrap;padding:12px 16px;gap:10px 14px;border-radius:20px}
.m .top .days,.m .top .sun,.m .top .sep{display:none}
.m .time b{font-size:54px;letter-spacing:-1px}
.m .time span{font-size:17px}
.m .now{margin-left:auto}
.m .now ha-icon{--mdc-icon-size:48px}
.m .now b{font-size:40px}.m .now span{font-size:17px}
.m .pill{margin-left:0;width:100%;max-width:none;justify-content:center;padding:10px 14px;font-size:21px}
.m .pill ha-icon{--mdc-icon-size:28px}
.m .grid{flex:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:none;grid-auto-rows:auto;gap:12px}
.m .grid>*{grid-row:auto!important;grid-column:auto!important}
.m .grid>.wide{grid-column:1/-1!important}
.m .tile{aspect-ratio:1/1;padding:14px 16px;border-radius:20px}
.m .tile.wide{aspect-ratio:auto}
.m .ico{width:64px;height:64px}.m .ico ha-icon{--mdc-icon-size:40px}
.m .nm{font-size:22px}.m .st{font-size:17px}
.m .ctl .ico{width:52px;height:52px}.m .ctl .ico ha-icon{--mdc-icon-size:32px}
.m .ctl .nm{font-size:19px}.m .ctl .st{font-size:16px}
.m .btn{height:54px}.m .btn ha-icon{--mdc-icon-size:32px}
.m .btns{gap:6px}
.m .gbtn{gap:10px;font-size:22px;font-weight:800}
.btnval{font-size:24px}
.m .card{border-radius:20px}
.m .recent .ev{font-size:18px}
.m .recent{min-height:190px}
.m .wxcard{display:flex;align-items:center;justify-content:space-between;padding:12px 16px}
.m .wxcard .days{gap:6px}.m .wxcard .day{min-width:58px;font-size:17px}
.m .wxcard .day ha-icon{--mdc-icon-size:32px}.m .wxcard .day span{font-size:19px}
.m .wxcard .sun b{font-size:21px}.m .wxcard .sun ha-icon{--mdc-icon-size:28px}
.m .grp .gi{grid-template-columns:repeat(2,minmax(0,1fr))!important}
.m .grp .gi .tile{aspect-ratio:1/1}
.m .gt{font-size:16px}
.m .acts{grid-template-columns:repeat(2,minmax(0,1fr))}
.m .qact{min-height:110px;font-size:19px}.m .qact ha-icon{--mdc-icon-size:40px}
.m .dimm .ico{width:52px;height:52px}.m .dimm .ico ha-icon{--mdc-icon-size:32px}
.m .dimm .nm{font-size:19px}.m .dimm .st{font-size:16px}
.m .slider{height:50px}
.m .keypad{height:520px}
.m .key{font-size:36px}
.m .ad{height:68px}.m .abtn{font-size:24px}
.m .status{padding:16px}
.m .status .ico{width:76px;height:76px}.m .status .ico ha-icon{--mdc-icon-size:48px}
.m .nm.xl{font-size:30px}
.m .thermo{min-height:300px}
.m .thermo .cur b{font-size:58px}.m .thermo .tv{font-size:48px}
.m .btn.bigb{width:70px;height:56px}
.m .stat .ico{width:48px;height:48px}.m .stat .ico ha-icon{--mdc-icon-size:30px}
.m .stat .nm{font-size:17px}.m .stat .big{font-size:32px}
.m .egrid{flex:none;gap:12px}
.m .scene{flex:none;height:auto;display:flex;flex-direction:column;background:linear-gradient(145deg,#272c35,#1a1e25)}
.m .sc{position:relative;top:0;transform:none;width:100%}
.m .lbls{position:static;grid-template-columns:repeat(2,1fr);padding:10px;gap:10px}
.m .lbl:first-child{grid-column:1/-1}
.m .lbl b{font-size:28px}
.m .erow{height:auto;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.m .erow .stat{aspect-ratio:1/1}
.m .erow>*{grid-row:auto!important;grid-column:auto!important}
.m .erow .stat:last-child{grid-column:1/-1!important;grid-column:1/-1;aspect-ratio:auto;min-height:140px}
.m .bl{grid-template-columns:1fr;padding-top:6px}
.m .bat span{width:150px}
.m .soon{min-height:300px}
.m .camgrid{flex:none;grid-template-columns:1fr;grid-template-rows:none;grid-auto-rows:auto}
.m .cam{aspect-ratio:16/9}
.m .camfull{position:fixed;inset:0;border-radius:0}
.m .tab{font-size:11px}.m .tab ha-icon{--mdc-icon-size:27px}
`;

customElements.define('tragaki-tablet-card', TragakiTabletCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'tragaki-tablet-card', name: 'Tragaki tablet', description: 'ChrisPom tablet screen' });
console.info(`%c TRAGAKI-TABLET %c ${TT_VERSION} `, 'background:#f29a7c;color:#000;font-weight:700', 'background:#222;color:#fff');

// Also load the Tablet v3 card (works even if the browser still has the old loader cached)
if (!customElements.get('tragaki-v3-card')) {
  const _v = new URL(import.meta.url).searchParams.get('v') || Date.now();
  import(`/local/tragaki/tragaki-v3-card.js?v=${_v}`).catch((e) => console.error('tragaki-v3 load failed', e));
}
