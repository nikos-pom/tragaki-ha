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
