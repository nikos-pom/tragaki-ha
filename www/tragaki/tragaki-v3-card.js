/* Tragaki tablet card v3 – the Kalamaki "new look", built for Tragaki (no house pictures).
 * One card draws the whole 1280×800 screen: Home, Rooms, Lights, Cameras, Climate, Weather, Alarm, System, Power.
 * Built on dioni-tablet3-card (nikos-pom/dioni-ha). Bigger text everywhere (presbyopia), no blur effects,
 * and the screen is patched in place on every update (no full redraw), so it stays smooth on the tablet.
 * Dashboard: /tablet-v3 · Resource: /local/tragaki/loader.js (the loader also imports this file).
 */
const V3 = '1.4.4';

const E = {
  kitchen: 'switch.switch_kitchen_left', cabinet: 'light.home_kitchen_light', entrance: 'switch.switch_kitchen_right',
  living: 'switch.switch_livingroom_up', desk: 'light.home_desk_light', pc: 'light.pc_back_light', tv: 'light.home_tv_light', dreamview: 'switch.home_tv_light_dreamview',
  bedroom: 'light.tragaki_bedroom_fan', bedroomTop: 'switch.tragaki_bedroom_fan_background_light', closet: 'switch.bedroom_switch_up',
  bath: 'switch.bathroom_light', hall: 'switch.hallway_light', outdoor: 'light.tragaki_outdoor_lights',
  curtain: 'cover.kitchen_curtain', shutters: 'cover.bedroom_shutters',
  printPlug: 'switch.workshop_plug_3d_printer', printStatus: 'sensor.workshop_chris_pom_3d_printer_print_status',
  printProgress: 'sensor.workshop_chris_pom_3d_printer_print_progress', printRemain: 'sensor.workshop_chris_pom_3d_printer_remaining_time',
  garage: 'script.garage_press',
  allOn: 'script.all_lights_on', allOff: 'script.all_lights_off', bedtime: 'script.bedtime', bedToggle: 'script.bedroom_light_toggle',
  movie: 'script.movie_mode_toggle', movieFlag: 'input_boolean.movie_mode_active',
  alarm: 'alarm_control_panel.tragaki_alarm',
  mainDoor: 'binary_sensor.main_door_sensor_contact', backDoor: 'binary_sensor.back_door_sensor_contact', middleDoor: 'binary_sensor.middle_door_contact',
  winLiving: 'binary_sensor.sensor_living_room_window_contact', winBedroom: 'binary_sensor.sensor_bedroom_window_contact', winBath: 'binary_sensor.sensor_bathroom_window_contact',
  motion: 'binary_sensor.kitchen_motion_sensor_occupancy',
  heatingSys: 'input_boolean.heating_system', climate: 'climate.heating', burner: 'binary_sensor.burner_running', hotWater: 'input_boolean.hot_water',
  comfort: 'input_number.heating_comfort_temp', nightT: 'input_number.heating_night_temp', nightStart: 'input_datetime.heating_night_start', nightEnd: 'input_datetime.heating_night_end',
  burnHeat: 'sensor.burner_heating_time_today', burnWater: 'sensor.burner_hot_water_time_today', oil: 'sensor.burner_oil_today', boilerT: 'sensor.boiler_relay_device_temperature',
  temp: 'sensor.w100_living_room_temperature', hum: 'sensor.w100_living_room_humidity',
  weather: 'weather.forecast_home', sun: 'sun.sun',
  totalW: 'sensor.tragaki_total_power', homeW: 'sensor.kitchen_tragaki_power_meter_power', acW: 'sensor.kitchen_pc_daikin_power_meter_power', rackW: 'sensor.rack_rack_power_switch_power',
  kwhToday: 'sensor.tragaki_energy_today', kwhMonth: 'sensor.tragaki_energy_this_month', costToday: 'sensor.tragaki_cost_today', costMonth: 'sensor.tragaki_cost_this_month',
  cpu: 'sensor.system_monitor_processor_use', ram: 'sensor.system_monitor_memory_use', cpuT: 'sensor.system_monitor_processor_temperature',
  coreUpd: 'update.home_assistant_core_update', bkLast: 'sensor.backup_last_successful_automatic_backup',
  z2m: 'binary_sensor.zigbee2mqtt_bridge_connection_state', zigbee: 'binary_sensor.zigbee_network_healthy', internet: 'binary_sensor.slzb_mr3u_internet',
  tabBat: 'sensor.kitchen_tablet_dashboard_battery', tabRestart: 'button.kitchen_tablet_dashboard_restart_browser', tabCache: 'button.kitchen_tablet_dashboard_clear_browser_cache',
};

// device key -> [entity ids, name, kind, room, icon]
const DEV = {
  kitchen: [[E.kitchen], 'Ceiling', 'light', 'kitchen', 'l_ceiling'], cabinet: [[E.cabinet], 'Cabinet', 'light', 'kitchen', 'l_shelf'],
  rack: [['light.rack_led_strip'], 'Rack', 'light', 'kitchen', 'l_string'],
  curtain: [[E.curtain], 'Curtain', 'shutter', 'kitchen', 'curtain'],
  living: [[E.living], 'Ceiling', 'light', 'living', 'l_spots'],desk: [[E.desk], 'Desk', 'light', 'living', 'l_desk'],
  pc: [[E.pc], 'PC light', 'light', 'kitchen', 'l_pc'], tv: [[E.tv], 'TV light', 'light', 'living', 'l_tv'],
  bedroom: [[E.bedroom, E.bedroomTop], 'Bedroom', 'light', 'bed', 'l_fan'], closet: [[E.closet], 'Closet', 'light', 'bed', 'closet'],
  shutters: [[E.shutters], 'Shutters', 'shutter', 'bed', 'shutter'],
  bath: [[E.bath], 'Bathroom', 'light', 'bath', 'l_down'], hall: [[E.hall], 'Hallway', 'light', 'bath', 'l_ceiling'],
  entrance: [[E.entrance], 'Entrance', 'light', 'outside', 'l_lantern'], outdoor: [[E.outdoor], 'Pergola', 'light', 'outside', 'l_string'],
  printer: [[E.printPlug], '3D printer', 'printer', 'workshop', 'printer'],
};
const ROOM_DEV = {};
Object.entries(DEV).forEach(([k, d]) => { (ROOM_DEV[d[3]] = ROOM_DEV[d[3]] || []).push(k); });
const LIGHT_KEYS = Object.keys(DEV).filter((k) => DEV[k][2] === 'light');
const ALL_LIGHT_IDS = LIGHT_KEYS.flatMap((k) => DEV[k][0]);
const ROOMS = [['kitchen', 'Kitchen', 'l_ceiling'], ['living', 'Living room', 'sofa'], ['bed', 'Bedroom', 'bed'], ['bath', 'Bath & hall', 'shower'], ['outside', 'Outside', 'l_lantern'], ['workshop', 'Workshop', 'printer']];
const NAMES = Object.fromEntries(ROOMS.map((r) => [r[0], r[1]]));
const PAGES = ROOMS.map((r) => r[0]);
const TABS = [['home', 'Home'], ['rooms', 'Rooms'], ['lights', 'Lights'], ['cameras', 'Cameras'], ['climate', 'Climate'], ['weather', 'Weather'], ['system', 'System'], ['alarm', 'Alarm'], ['power', '']];
const CAMS = [
  ['camera.patio_main_door_high_resolution_channel', 'Main door', 'binary_sensor.patio_main_door_person_detected', 'binary_sensor.patio_main_door_motion'],
  ['camera.garage_dromos_high_resolution_channel', 'Road', 'binary_sensor.garage_dromos_person_detected', 'binary_sensor.garage_dromos_motion'],
  ['camera.back_yard_back_door_high_resolution_channel', 'Back yard', null, 'binary_sensor.back_yard_back_door_motion'],
  ['camera.workshop_workshop_high_resolution_channel', 'Workshop', null, 'binary_sensor.workshop_workshop_motion'],
];
const SENSORS = [[E.mainDoor, 'Main door', 'door'], [E.backDoor, 'Back door', 'door'], [E.middleDoor, 'Middle door', 'door'],
  [E.winLiving, 'Living room', 'window'], [E.winBedroom, 'Bedroom', 'window'], [E.winBath, 'Bathroom', 'window'], [E.motion, 'Kitchen motion', 'motion']];
const BATTERIES = [
  ['sensor.kitchen_motion_sensor_battery', 'Kitchen motion'], ['sensor.main_door_sensor_battery', 'Main door'], ['sensor.back_door_sensor_battery', 'Back door'],
  ['sensor.middle_door_battery', 'Middle door'], ['sensor.sensor_bathroom_window_battery', 'Bathroom window'], ['sensor.kitchen_curtain_battery', 'Curtain'],
  ['sensor.w100_living_room_battery', 'W100 thermostat'], ['sensor.wireless_switch_livingroom_battery', 'Living room switch'],
];
const WX = { 'clear-night': 'Clear night', cloudy: 'Cloudy', exceptional: 'Warning', fog: 'Fog', hail: 'Hail', lightning: 'Lightning', 'lightning-rainy': 'Storm', partlycloudy: 'Partly cloudy', pouring: 'Pouring', rainy: 'Rainy', snowy: 'Snow', 'snowy-rainy': 'Sleet', sunny: 'Sunny', windy: 'Windy', 'windy-variant': 'Windy' };
const ALARM = { disarmed: 'Disarmed', armed_away: 'Armed', armed_home: 'Armed home', arming: 'Arming…', pending: 'Entry delay', triggered: 'ALARM', unavailable: 'Offline' };

// activity log: entity -> [label, kind]
const LOGE = {
  [E.kitchen]: ['Kitchen light', 'light'], [E.cabinet]: ['Cabinet light', 'light'], [E.living]: ['Living room light', 'light'], [E.desk]: ['Desk light', 'light'],
  [E.pc]: ['PC light', 'light'], [E.tv]: ['TV light', 'light'], [E.bedroom]: ['Bedroom light', 'light'], [E.closet]: ['Closet light', 'light'],
  [E.bath]: ['Bathroom light', 'light'], [E.hall]: ['Hallway light', 'light'], [E.entrance]: ['Entrance light', 'light'], [E.outdoor]: ['Pergola', 'light'],
  [E.curtain]: ['Curtain', 'home'], [E.shutters]: ['Bedroom shutters', 'home'], [E.alarm]: ['Alarm', 'sec'],
  [E.mainDoor]: ['Main door', 'sec'], [E.backDoor]: ['Back door', 'sec'], [E.middleDoor]: ['Middle door', 'sec'],
  [E.winLiving]: ['Living room window', 'sec'], [E.winBedroom]: ['Bedroom window', 'sec'], [E.winBath]: ['Bathroom window', 'sec'],
  [E.heatingSys]: ['Heating', 'home'], [E.hotWater]: ['Hot water', 'home'], [E.garage]: ['Garage door', 'sec'],
};
const FILTERS = [['all', 'All'], ['light', 'Lights'], ['sec', 'Security'], ['home', 'Home']];

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const hhmm = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
const chev = (up) => `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${up ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'}"/></svg>`;
const ICON = {
  l_spots: '<path d="M3 5h18M6 5v3M12 5v3M18 5v3M4 13l1-5h2l1 5zM10 13l1-5h2l1 5zM16 13l1-5h2l1 5z"/><path d="M6 16v2M12 16v2M18 16v2" opacity=".55"/>',
  l_fan: '<circle cx="12" cy="9" r="2"/><path d="M12 7c0-3 3-4 5-3M14 10c3 1 4 4 2 5M10 10c-3 1-6 0-6-2"/><path d="M8 17h8M10 20h4" opacity=".55"/>',
  l_pc: '<path d="M6 5h12v8H6zM12 13v3M8 16h8M3 19h18"/><path d="M3 7v4M21 7v4" opacity=".55"/>',
  l_tv: '<path d="M5 6h14v9H5zM12 15v3M9 21h6M12 18v3"/><path d="M2 8v5M22 8v5M8 3h8" opacity=".55"/>',
  l_shelf: '<path d="M3 3h18v8H3zM3 7h18M3 12.5h18"/><path d="M6 15l-1 3M12 15v3.5M18 15l1 3" opacity=".55"/>',
  l_desk: '<path d="M8 3h8v6H8zM12 9v3M3 12h18M5 12v9M19 12v9"/><path d="M7 15h10" opacity=".55"/>',
  l_ceiling: '<path d="M3 7h18M6 7a6 4.5 0 0 0 12 0"/><path d="M12 14.5v3.5M7 13.5l-1.6 2.6M17 13.5l1.6 2.6" opacity=".55"/>',
  l_down: '<path d="M3 5h18M5 5a2.5 2.5 0 0 0 5 0M14 5a2.5 2.5 0 0 0 5 0"/><path d="M7.5 10v3M6 10.5l-1.2 2.4M9 10.5l1.2 2.4M16.5 10v3M15 10.5l-1.2 2.4M18 10.5l1.2 2.4" opacity=".55"/>',
  l_lantern: '<path d="M5 3v18M5 9h4M8.5 7L12 4l3.5 3zM9.5 7h5v8h-5zM10.5 15h3v2h-3z"/><path d="M17.5 10h2M17 13.5l1.8 1" opacity=".55"/>',
  l_string: '<path d="M2 5c3 4 7 4 10 0 3 4 7 4 10 0"/><path d="M5 8v2M9 9v2M15 9v2M19 8v2"/><circle cx="5" cy="12" r="1.2"/><circle cx="9" cy="13" r="1.2"/><circle cx="15" cy="13" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
  closet: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M10 11v2M14 11v2"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
  power: '<path d="M12 3v8"/><path d="M6.3 6.8a8 8 0 1 0 11.4 0"/>',
  sunrise: '<path d="M17 18a5 5 0 0 0-10 0"/><path d="M12 2v7M4.2 10.2l1.4 1.4M1 18h2M21 18h2M18.4 11.6l1.4-1.4M23 22H1M8 6l4-4 4 4"/>',
  sunset: '<path d="M17 18a5 5 0 0 0-10 0"/><path d="M12 9V2M4.2 10.2l1.4 1.4M1 18h2M21 18h2M18.4 11.6l1.4-1.4M23 22H1M16 5l-4 4-4-4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  movie: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M7 5l2 4M12 5l2 4M17 5l2 4"/>',
  shutter: '<path d="M4 4h16M5 8h14M5 12h14M5 16h14"/>',
  curtain: '<path d="M3 3h18M5 3c0 6 2 12 5 18H4zM19 3c0 6-2 12-5 18h6z"/>',
  house: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
  grid: '<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
  cam: '<rect x="3" y="7" width="13" height="10"/><path d="M16 10l5-3v10l-5-3"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
  thermo: '<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/>',
  flame: '<path d="M12 3c3 4 6 6.5 6 10a6 6 0 0 1-12 0c0-2 1-3.5 2-4.5.5 2 1.5 3 2.5 3C10 8 11 5.5 12 3z"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9 15a3 3 0 0 0 3 3" opacity=".6"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/>',
  shieldok: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  garage: '<path d="M3 10l9-6 9 6v10H3z"/><path d="M7 20v-7h10v7M7 16h10"/>',
  printer: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 17h8M12 7v6M9 10h6"/>',
  door: '<path d="M5 21V3h11v18M3 21h16M13 12h.01"/>',
  window: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M4 12h16"/>',
  motion: '<circle cx="12" cy="5" r="2"/><path d="M10 22l2-7 3 3v4M8 12l2-4 4 1 3 3M6 15l3-3"/>',
  sofa: '<path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><path d="M2 12a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2zM5 17v2M19 17v2"/>',
  bed: '<path d="M3 18v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6M3 14h18M6 9V6"/>',
  shower: '<path d="M5 12h14M12 5v2M7 19l1-4M12 19v-4M17 19l-1-4M6 12a6 6 0 0 1 12 0"/>',
  dots: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
};
const WXI = {
  sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  cloud: '<path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 11 3.5 3.5 0 0 0 7 18z"/>',
  part: '<path d="M8 4.5V3M3.5 8H2M4.8 4.8l-1-1M13 6.2a4 4 0 0 0-7.6 2.6"/><path d="M8.5 20h9a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 8.4 14 3 3 0 0 0 8.5 20z"/>',
  rain: '<path d="M7 15h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 8 3.5 3.5 0 0 0 7 15z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>',
  storm: '<path d="M7 15h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 8 3.5 3.5 0 0 0 7 15z"/><path d="M12 15l-2 4h3l-2 4"/>',
  snow: '<path d="M7 15h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 8 3.5 3.5 0 0 0 7 15z"/><path d="M8 19h.01M12 21h.01M16 19h.01"/>',
  fog: '<path d="M4 10h16M3 14h18M6 18h12M7 6h10"/>',
  wind: '<path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3M3 19h7"/>',
};
const WXK = { 'clear-night': 'moon', cloudy: 'cloud', exceptional: 'storm', fog: 'fog', hail: 'snow', lightning: 'storm', 'lightning-rainy': 'storm', partlycloudy: 'part', pouring: 'rain', rainy: 'rain', snowy: 'snow', 'snowy-rainy': 'snow', sunny: 'sun', windy: 'wind', 'windy-variant': 'wind' };
const wxIcon = (cond, size = 40, color = 'var(--ic)') => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${WXI[WXK[cond] || 'cloud']}</svg>`;
const BEAR = (b) => (b == null ? '' : ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(((+b % 360) / 45)) % 8]);
const svg = (k, size = 28, color = 'var(--ic)') => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k] || ICON.bulb}</svg>`;

// Patch the live DOM to match new HTML instead of replacing it.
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
    morphKids(o, n);
  }
  for (let i = oc.length - 1; i >= nc.length; i--) p.removeChild(oc[i]);
}
function morphAttrs(o, n) {
  for (const a of Array.from(o.attributes)) if (!n.hasAttribute(a.name) && !(a.name === 'src' && o.dataset.cam)) o.removeAttribute(a.name);
  for (const a of Array.from(n.attributes)) {
    const cur = o.getAttribute(a.name);
    if (cur === a.value) continue;
    if (a.name === 'src' && o.tagName === 'IMG' && o.dataset.cam && cur) continue; // camera pictures refresh themselves
    o.setAttribute(a.name, a.value);
  }
}

const CSS = `
:host{display:block}
*{box-sizing:border-box}
.wrap{position:fixed;inset:0;z-index:100;background:#0B0B0C;overflow:hidden}
.screen{--tx:#fff;--ic:#E8E6E3;--mu:#B8BDC4;--soft:rgba(255,255,255,.07);--soft2:rgba(255,255,255,.12);--line:rgba(255,255,255,.1);--badbg:linear-gradient(160deg,#5a1a1a,#2a1414);--ok:#4ED19A;--warn:#FFC36B;--badtx:#FF8A8A;--hot:#FF9A5A;position:absolute;left:0;top:0;width:1280px;height:800px;transform-origin:0 0;color:#EDEBE8;font-family:Poppins,system-ui,sans-serif;font-weight:400;padding:14px 16px 16px;display:flex;flex-direction:column;gap:12px;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;
  background:radial-gradient(ellipse 70% 55% at 85% 0%,rgba(175,99,75,.16),transparent 70%),radial-gradient(ellipse 60% 50% at 0% 100%,rgba(60,80,120,.14),transparent 70%),linear-gradient(180deg,#141519,#0E0F12)}
button{font:inherit;color:inherit;cursor:pointer;margin:0}
.hdr{height:64px;flex:none;display:flex;align-items:center;gap:16px;padding:0 4px}
.clock{font-size:46px;font-weight:300;line-height:1;color:#fff}
.sub{display:flex;flex-direction:column;line-height:1.2;font-size:18px;color:#D3D6DB;white-space:nowrap}
.tabs{flex:1;display:flex;justify-content:center;gap:6px}
.tab{height:52px;padding:0 15px;font-size:19px;white-space:nowrap;border-radius:999px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#E8E6E3}
.tab.on{border-color:var(--a);background:rgba(175,99,75,.32);color:#fff}
.inside{font-size:19px;color:#D3D6DB;white-space:nowrap;text-align:right;line-height:1.2}
.main{flex:1;min-height:0;display:flex;gap:14px}
.card{border-radius:24px;border:1px solid rgba(255,255,255,.10);background:linear-gradient(160deg,#1D1F24,#16171B);padding:18px 20px}
.card.on{border-color:rgba(233,165,142,.45);background:linear-gradient(160deg,rgba(110,58,42,.55),#1B1B1E)}
.muted{color:#B8BDC4}.dim{color:#9CA2AA}.white{color:#fff}
.lbl2{font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:#A9AEB5}
.h2{font-size:24px;color:#fff;line-height:1.2}
.dot{width:12px;height:12px;border-radius:50%;flex:none;background:#5A5E66;display:inline-block}
.dot.on{background:var(--a);box-shadow:0 0 8px var(--a)}
.dot.ok{background:#4ED19A;box-shadow:0 0 8px #4ED19A}
.dot.red{background:#E5484D;box-shadow:0 0 8px #E5484D}
.btn{color:var(--tx);border-radius:18px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);display:flex;align-items:center;justify-content:center;gap:12px;padding:0 16px;font-size:20px;color:#fff}
.btn.sel{border-color:var(--a);background:rgba(175,99,75,.35)}
.sbtn{border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);font-size:18px;height:48px;color:#fff;padding:0 14px}
.sbtn.sel{border-color:var(--a);background:rgba(175,99,75,.38)}
.row{display:flex;justify-content:space-between;align-items:center;font-size:20px;gap:12px}
.pill{flex:none;font-size:15px;padding:6px 14px;border-radius:999px;background:rgba(255,255,255,.1);color:#E2E4E7;white-space:nowrap}
.pill.on{background:rgba(175,99,75,.4);color:#FBE0D4}
.pill.red{background:rgba(229,72,77,.35);color:#FFD5D6}
/* device tiles */
.tile{position:relative;overflow:hidden;border-radius:24px;border:1px solid rgba(255,255,255,.10);background:linear-gradient(160deg,#1E1F23,#17181B)}
.tile.on{border-color:rgba(233,165,142,.5);background:linear-gradient(160deg,rgba(110,58,42,.58),#1B1B1E)}
.tile .tap{position:absolute;inset:0;border:none;background:transparent;padding:16px;display:flex;flex-direction:column;align-items:flex-start;text-align:left;border-radius:24px}
.tile .ci{width:54px;height:54px;flex:none;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08)}
.tile.on .ci{background:rgba(175,99,75,.3)}
.tname{font-size:23px;line-height:1.15;color:#fff;margin-top:auto}
.tstate{font-size:18px;color:#B8BDC4;margin-top:2px}
.tile.on .tstate{color:var(--a2)}
.swt{width:60px;height:34px;border-radius:999px;border:none;padding:0;position:relative;flex:none;background:rgba(255,255,255,.22)}
.swt.on{background:var(--a)}
.swt span{position:absolute;top:4px;left:4px;width:26px;height:26px;border-radius:50%;background:#FBF7EF;transition:left .2s ease}
.swt.on span{left:30px}
.tk{position:relative;height:36px;touch-action:none;cursor:pointer}
.tk .row{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;pointer-events:none}
.tk .row i{width:2px;height:11px;border-radius:1px;background:rgba(255,255,255,.32)}
.tk .row i.big{height:18px}
.tk .row i.lit{background:var(--a2)}
.tk .kn{position:absolute;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;border:2px solid #FBF7EF;box-shadow:0 0 0 3px rgba(0,0,0,.35);background:radial-gradient(circle,#FBF7EF 0 3px,transparent 4px);pointer-events:none}
.vtk{position:relative;flex:1;width:48px;margin:12px 0;touch-action:none;cursor:pointer}
.vtk .col{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;align-items:center;pointer-events:none}
.vtk .col i{width:12px;height:2px;border-radius:1px;background:rgba(255,255,255,.35)}
.vtk .col i.big{width:24px}
.vtk .col i.lit{background:var(--a)}
.vtk .kn{position:absolute;left:50%;width:32px;height:32px;margin:-16px 0 0 -16px;border-radius:50%;border:3px solid var(--a);background:radial-gradient(circle,var(--a) 0 5px,#16171B 6px);pointer-events:none}
.pm2{display:flex;width:max-content;border-radius:999px;background:rgba(255,255,255,.1);overflow:hidden}
.pm2 button{width:60px;height:52px;border:none;background:transparent;color:#fff;font-size:26px;padding:0}
.pm2 button+button{border-left:1px solid rgba(255,255,255,.15)}
.ud3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.ud3 button{height:56px;border-radius:16px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.07);color:#fff;display:grid;place-items:center;padding:0;font-size:18px}
.fav{height:50px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.07);color:#fff;font-size:17px}
/* home dock tiles */
.dt{position:relative;border-radius:22px;border:1px solid rgba(255,255,255,.10);background:linear-gradient(160deg,#1E1F23,#17181B);padding:14px 16px;display:flex;flex-direction:column;align-items:flex-start;text-align:left;min-width:0}
.dt.on{border-color:rgba(233,165,142,.55);background:linear-gradient(160deg,rgba(110,58,42,.6),#1B1B1E)}
.dt .dn{margin-top:auto;font-size:21px;line-height:1.15;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.dt .ds{font-size:17px;color:#A9AEB5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.dt.on .ds{color:#F6D2C2}
.dt .swt{width:50px;height:28px}.dt .swt span{top:3px;left:3px;width:22px;height:22px}.dt .swt.on span{left:25px}
/* rooms */
.mz{position:relative;overflow:hidden;border-radius:26px;border:1px solid rgba(255,255,255,.10);background:linear-gradient(150deg,#22242A,#17181B);cursor:pointer;padding:20px;display:flex;flex-direction:column;text-align:left}
.mz.on{border-color:rgba(233,165,142,.5);background:radial-gradient(ellipse 80% 70% at 20% 0%,rgba(175,99,75,.42),transparent 70%),linear-gradient(150deg,#2A2220,#17181B)}
.mz .big{width:84px;height:84px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.07)}
.mz.on .big{background:rgba(175,99,75,.35);box-shadow:0 0 30px rgba(175,99,75,.35)}
.mz .bb{position:absolute;right:16px;top:16px;width:60px;height:60px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06)}
.mz.on .bb{border-color:var(--a);background:rgba(175,99,75,.35)}
.pchip{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 14px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);font-size:16px;color:#fff;white-space:nowrap}
.roombar{height:64px;flex:none;display:flex;gap:8px}
.rb{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:10px;font-size:19px;white-space:nowrap;border-radius:18px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#E2E4E7}
.rb.cur{border-color:var(--a);background:rgba(175,99,75,.32);color:#fff}
/* lights page */
.lr{position:relative;height:76px;flex:none;display:flex;align-items:center;gap:12px;padding:0 12px 0 14px;border-radius:20px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04)}
.lr.cur{border:2px solid var(--a);background:rgba(120,62,44,.55)}
.lr.cur::after{content:'';position:absolute;right:-25px;top:50%;margin-top:-24px;border-top:24px solid transparent;border-bottom:24px solid transparent;border-left:24px solid var(--a)}
.lr .hm{width:46px;height:46px;flex:none;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08)}
.lr.lit .hm{background:rgba(175,99,75,.3)}
.rd{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;padding:0;border:2px solid rgba(255,255,255,.3);background:transparent}
.rd.on{border-color:var(--a);background:var(--a)}
.lt{padding:16px 18px;border-radius:24px;display:flex;flex-direction:column;border:1px solid rgba(255,255,255,.12);background:linear-gradient(160deg,#1E1F23,#17181B)}
.lt.on{border-color:rgba(233,165,142,.5);background:linear-gradient(160deg,rgba(110,58,42,.55),#1B1B1E)}
.lt .ci{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08)}
.lt.on .ci{background:rgba(175,99,75,.3)}
/* popup */
.lpw{position:absolute;inset:0;z-index:300;display:grid;place-items:center;background:rgba(6,8,12,.6)}
.lpc{width:520px;padding:24px 26px 26px;border-radius:28px;border:1px solid rgba(233,165,142,.35);background:linear-gradient(165deg,#3A2A25,#16181D);box-shadow:0 20px 60px rgba(0,0,0,.55);color:#fff;display:flex;flex-direction:column;gap:14px}
.lpc .lbl{font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:#B8BDC4}
.lpc .pm{display:flex;border-radius:999px;background:rgba(255,255,255,.1);overflow:hidden}
.lpc .pm button{width:64px;height:52px;border:none;background:transparent;color:#fff;font-size:26px;padding:0}
.lpc .pm button+button{border-left:1px solid rgba(255,255,255,.15)}
.lpc .tk{height:44px}
.lpc .scale{display:flex;justify-content:space-between;font-size:14px;color:#9CA2AA;margin-top:-6px}
.ctk .row i{background:rgba(255,255,255,.35)}
.hue{position:relative;height:34px;border-radius:999px;touch-action:none;cursor:pointer;background:linear-gradient(90deg,#f00,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,#f00)}
.hue .kn,.ctk .kn{position:absolute;top:50%;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px rgba(0,0,0,.4);pointer-events:none}
.sw{display:flex;gap:10px;flex-wrap:wrap}
.sw button{width:50px;height:50px;border-radius:50%;border:2px solid rgba(255,255,255,.2);padding:0;display:grid;place-items:center;color:#222;font-size:20px}
.sw button.sel{border-color:#fff;box-shadow:0 0 0 3px var(--a)}
/* cameras */
.camt{position:relative;overflow:hidden;padding:0;border-radius:24px;border:1px solid rgba(255,255,255,.16);background:#0B0B0C}
.camimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#0B0B0C}
.label{position:absolute;padding:8px 14px;border-radius:999px;background:rgba(10,12,16,.72);font-size:19px;color:#fff;display:inline-flex;align-items:center;gap:10px}
/* alarm keypad */
.kp{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.kp button{height:auto;min-height:0;border-radius:22px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);font-size:54px;font-weight:500;color:#fff;padding:0}
.kp button.fn{font-size:40px;color:var(--a2)}
.code{height:72px;border-radius:20px;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;gap:16px;font-size:24px;color:#9CA2AA}
.code i{width:20px;height:20px;border-radius:50%;background:#fff}
.bar{height:12px;border-radius:999px;background:rgba(255,255,255,.12);overflow:hidden}.bar>i{display:block;height:100%;border-radius:999px;background:var(--a)}
.scroll{overflow:auto}
.lrow{display:grid;grid-template-columns:64px 18px 1fr;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.08);font-size:19px}

/* ===== LIGHT GLASS THEME (sunset photo behind frosted white glass, dark text) ===== */
.screen.light{--tx:#121418;--ic:#262A31;--mu:#3B4049;--soft:rgba(255,255,255,.55);--soft2:rgba(255,255,255,.7);--line:rgba(20,22,26,.12);
  --badbg:linear-gradient(160deg,rgba(255,214,214,.92),rgba(255,236,236,.88));--ok:#0F7A4C;--warn:#9A5B00;--badtx:#B3141A;--hot:#C2410C;
  color:var(--tx);background:var(--bgimg) center/cover no-repeat,#E9C6B0}
.screen.light::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,0) 30%,rgba(255,255,255,.10));pointer-events:none}
.screen.light>*{position:relative}
.light .clock{color:#121418;text-shadow:0 1px 12px rgba(255,255,255,.7)}
.light .sub,.light .inside{color:#1F232A;font-weight:500;text-shadow:0 1px 10px rgba(255,255,255,.8)}
.light .muted{color:#3B4049}.light .dim{color:#4A505A}.light .white{color:#121418}
.light .lbl2,.light .lpc .lbl{color:#4A505A;font-weight:600}
.light .h2{color:#121418}
/* glass surfaces */
.light .card,.light .tile,.light .dt,.light .mz,.light .lt,.light .lr,.light .tab,.light .rb,.light .btn,.light .sbtn,.light .kp button,.light .ud3 button,.light .fav,.light .pchip{
  background:rgba(255,255,255,.74);border:1px solid rgba(255,255,255,.95);box-shadow:0 6px 22px rgba(70,30,15,.14),inset 0 1px 0 rgba(255,255,255,.9);color:#121418}
.light.blur .card,.light.blur .tile,.light.blur .dt,.light.blur .mz,.light.blur .lt,.light.blur .lr,.light.blur .tab,.light.blur .rb{-webkit-backdrop-filter:blur(14px) saturate(1.3);backdrop-filter:blur(14px) saturate(1.3);background:rgba(255,255,255,.55)}
.light .card.on,.light .tile.on,.light .dt.on,.light .mz.on,.light .lt.on{background:linear-gradient(160deg,#FFD9C4,#FFEDE3);border:2px solid #AF634B;box-shadow:0 8px 26px rgba(175,99,75,.35)}
.light .tab.on,.light .rb.cur,.light .btn.sel,.light .sbtn.sel{background:#AF634B;border-color:#AF634B;color:#fff}
.light .tab.on svg,.light .btn.sel svg{stroke:#fff}
.light .lr.cur{background:rgba(255,226,208,.95);border:2px solid #AF634B}
.light .dt .dn,.light .tname{color:#121418}
.light .dt .ds,.light .tstate{color:#3B4049}
.light .dt.on .ds,.light .tile.on .tstate{color:#8E3B20;font-weight:500}
.light .tile .ci,.light .lt .ci,.light .lr .hm,.light .mz .big{background:rgba(255,255,255,.8)}
.light .tile.on .ci,.light .lt.on .ci,.light .lr.lit .hm,.light .mz.on .big{background:rgba(175,99,75,.2);box-shadow:none}
.light .mz .bb{background:rgba(255,255,255,.85);border-color:rgba(20,22,26,.15)}
.light .mz.on .bb{background:#AF634B;border-color:#AF634B}.light .mz.on .bb svg{stroke:#fff}
.light .swt{background:rgba(20,22,26,.25)}.light .swt.on{background:#AF634B}
.light .swt span{background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3)}
.light .pill{background:rgba(20,22,26,.08);color:#1F232A;font-weight:500}
.light .pill.on{background:#AF634B;color:#fff}
.light .pill.red{background:#C62828;color:#fff}
.light .pchip{box-shadow:none;background:rgba(255,255,255,.75)}
.light .rd{border-color:rgba(20,22,26,.3)}.light .rd.on{border-color:#AF634B;background:#AF634B}
.light .tk .row i{background:rgba(20,22,26,.3)}.light .tk .row i.lit{background:#AF634B}
.light .tk .kn{border-color:#AF634B;background:radial-gradient(circle,#AF634B 0 4px,#fff 5px);box-shadow:0 1px 4px rgba(0,0,0,.3)}
.light .vtk .col i{background:rgba(20,22,26,.3)}.light .vtk .kn{background:radial-gradient(circle,var(--a) 0 5px,#fff 6px)}
.light .pm2,.light .lpc .pm{background:rgba(255,255,255,.8);box-shadow:0 2px 8px rgba(0,0,0,.1)}
.light .pm2 button,.light .lpc .pm button{color:#121418}
.light .pm2 button+button,.light .lpc .pm button+button{border-left-color:rgba(20,22,26,.15)}
.light .bar{background:rgba(20,22,26,.12)}
.light .lrow{border-bottom-color:rgba(20,22,26,.1)}
.light .code{background:rgba(255,255,255,.8);color:#3B4049}.light .code i{background:#121418}
.light .kp button.fn{color:#8E3B20}
.light .lpw{background:rgba(40,25,20,.35)}
.light .lpc{background:rgba(255,250,246,.97);border-color:rgba(175,99,75,.5);color:#121418;box-shadow:0 20px 60px rgba(40,20,10,.35)}
.light .lpc .scale{color:#4A505A}
.light .sw button{border-color:rgba(20,22,26,.2)}.light .sw button.sel{border-color:#121418}
.light .camt{border-color:rgba(255,255,255,.9);box-shadow:0 6px 22px rgba(70,30,15,.2)}
.label{color:#fff}
.light .dot{background:#8A9099}

/* home room cards with lights inside */
.dt.rg{padding:12px 14px}
.lb{min-width:0;display:flex;align-items:center;gap:8px;padding:0 8px;border-radius:18px;text-align:left;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:var(--tx)}
.lb .li{width:44px;height:44px;flex:none;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08)}
.lb.on{border-color:var(--a);background:rgba(175,99,75,.3)}.lb.on .li{background:var(--a)}
.lb .ln{display:block;font-size:20px;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lb .ls{display:block;font-size:16px;color:var(--mu);white-space:nowrap}.lb.on .ls{color:var(--a2);font-weight:500}
.light .lb{background:rgba(255,255,255,.8);border:1px solid rgba(20,22,26,.1)}
.light .lb.on{background:#fff;border:2px solid #AF634B}
.light .lb .li{background:rgba(20,22,26,.06)}.light .lb.on .li{background:#AF634B}


.tab.alm{color:#FF6B6B;font-weight:600}.tab.alm.on{background:#C62828;border-color:#C62828;color:#fff}
.light .tab.alm{color:#C62828;font-weight:600}.light .tab.alm.on{background:#C62828;border-color:#C62828;color:#fff}

.light.dbg .clock,.light.dbg .sub,.light.dbg .inside,.light.dbg .inside b{color:#fff !important;text-shadow:none}
.light.dbg::before{display:none}

.light.dbg .card,.light.dbg .tile,.light.dbg .dt,.light.dbg .mz,.light.dbg .lt,.light.dbg .lr,.light.dbg .tab,.light.dbg .rb,.light.dbg .btn,.light.dbg .sbtn,.light.dbg .kp button{background:rgba(255,255,255,.93)}
.light.dbg .card.on,.light.dbg .tile.on,.light.dbg .dt.on,.light.dbg .mz.on,.light.dbg .lt.on{background:linear-gradient(160deg,#FFE0CF,#FFF3EC)}
.light.dbg .btn.sel,.light.dbg .sbtn.sel{background:#AF634B}
.light.dbg .tab.on{background:#fff;border:3px solid #7A3A26;color:#7A3A26;font-weight:600}.light.dbg .tab.on svg{stroke:#7A3A26}
.light.dbg .tab.alm.on{background:#C62828;border-color:#fff;color:#fff}

.light.dbg .onbg,.light.dbg .onbg div{color:#fff !important}
.light.dbg .swt:not(.on){background:rgba(20,22,26,.3)}.light.dbg .onbg .swt:not(.on){background:rgba(255,255,255,.45)}

.light.dbg .rb.cur{background:#fff;border:3px solid #7A3A26;color:#7A3A26;font-weight:600}
`;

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
