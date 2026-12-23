// Brands: the brand of the model (brandOf), else the one of the integration (PLATFORMS) gives the logo of the
// header and the accent color of the buttons, from the logo: [light theme, dark theme]. The light-theme shades are
// darker so that the tinted buttons keep at least the contrast of the Roborock red (≈ 3.5:1) on a white card;
// the dark-theme ones are the logo colors.
import { IMG_LOGO, IMG_LOGO_DREAME, IMG_LOGO_DYSON, IMG_LOGO_ECOVACS, IMG_LOGO_EUFY, IMG_LOGO_IROBOT, IMG_LOGO_MATTER, IMG_LOGO_MIHOME, IMG_LOGO_NARWAL, IMG_LOGO_SWITCHBOT, IMG_LOGO_VALETUDO, IMG_LOGO_XIAOMI } from "./constants.js";
import { brandOf } from "./models.js";

export const BRANDS = {
  roborock: { logo: IMG_LOGO, name: "Roborock", site: "https://www.roborock.com", accent: ["#ea0029", "#ea0029"] },
  mihome: { logo: IMG_LOGO_MIHOME, name: "Xiaomi Mi Home", site: "https://home.mi.com", accent: ["#2a7f57", "#43b17e"] },
  xiaomi: { logo: IMG_LOGO_XIAOMI, name: "Xiaomi", site: "https://www.mi.com", accent: ["#c24c00", "#ff6900"] },
  dreame: { logo: IMG_LOGO_DREAME, name: "Dreame", site: "https://www.dreametech.com", accent: ["#8a6a3c", "#c9a46e"] },
  ecovacs: { logo: IMG_LOGO_ECOVACS, name: "Ecovacs", site: "https://www.ecovacs.com", accent: ["#0b6bc4", "#3d9be9"] },
  dyson: { logo: IMG_LOGO_DYSON, name: "Dyson", site: "https://www.dyson.com", accent: ["#4a4a4a", "#b8b8b8"] },
  irobot: { logo: IMG_LOGO_IROBOT, name: "iRobot", site: "https://www.irobot.com", accent: ["#4a8209", "#64a70b"] },
  switchbot: { logo: IMG_LOGO_SWITCHBOT, name: "SwitchBot", site: "https://www.switch-bot.com", accent: ["#b8292b", "#e5484d"] },
  // Narwal (sjmotew/NarwalIntegration): the integration's icon, its teal for the accent.
  narwal: { logo: IMG_LOGO_NARWAL, name: "Narwal", site: "https://www.narwal.com", accent: ["#04788a", "#06a8bf"] },
  // Eufy (jeppesens/eufy-clean): the blue of its logo, on a white tile.
  eufy: { logo: IMG_LOGO_EUFY, name: "Eufy", site: "https://www.eufy.com", accent: ["#005d8e", "#2f9fd6"] },
  // A Matter robot of a manufacturer the cards do not know: the Matter mark and a neutral slate accent.
  matter: { logo: IMG_LOGO_MATTER, name: "Matter", site: "https://csa-iot.org/all-solutions/matter/", accent: ["#475569", "#94a3b8"] },
  // A Valetudo robot of a brand the cards do not know (Viomi, Eureka…): the Valetudo mark and its blue.
  valetudo: { logo: IMG_LOGO_VALETUDO, name: "Valetudo", site: "https://valetudo.cloud", accent: ["#0076ff", "#52aeff"] },
};
export const brandFor = (dev) => BRANDS[brandOf(dev.model)] || BRANDS[platformBrand(dev)] || BRANDS.roborock;
// Accent of the device's brand for the current theme, overriding the default red of the shared styles.
export const accentStyle = (dev, hass) => `:host { --vc-accent: ${brandFor(dev).accent[hass?.themes?.darkMode ? 1 : 0]}; }`;
// Integrations the cards read → their logo.
export const PLATFORMS = {
  roborock: "roborock",
  xiaomi_miio: "mihome",
  xiaomi_home: "xiaomi",
  dreame_vacuum: "dreame",
  ecovacs: "ecovacs",
  dyson_local: "dyson",
  roomba: "irobot",
  roomba_plus: "irobot",
  braava_240_ble: "irobot",
  switchbot: "switchbot",
  switchbot_cloud: "switchbot",
  narwal: "narwal",
  robovac_mqtt: "eufy",
  // Matter is a protocol, not a brand: the brand comes from the device's manufacturer (platformBrand).
  matter: null,
  // Valetudo (https://valetudo.cloud), over MQTT: a firmware, not a brand. The brand comes from its model name
  // (« Roborock S5 »). Its entities are MQTT entities of a device made by « Valetudo » (see valetudoPlatform).
  valetudo: null,
};
// Valetudo: the manufacturer it gives to its device in Home Assistant.
export const VALETUDO = "Valetudo";
// Platform the cards give to an entity: "valetudo" for the MQTT entities of a Valetudo robot, else its own. Other MQTT
// devices (Zigbee2MQTT…) keep "mqtt", which the cards do not read.
export const valetudoPlatform = (e, devices) =>
  e.platform === "mqtt" && devices?.[e.device_id]?.manufacturer === VALETUDO ? "valetudo" : e.platform;
// Valetudo entities the cards leave out: its map camera is a placeholder picture that carries the map data for map
// cards (a map is set with map_entity), and its buttons (locate sound, consumable resets…) are no routines.
export const VALETUDO_SKIPPED = ["camera", "button"];
// Matter, Valetudo: manufacturer of the device (Matter) or first word of the model name (Valetudo) → brand.
export const MATTER_MANUFACTURERS = [
  [/switchbot|woan/i, "switchbot"], // SwitchBot is made by Woan Technology
  [/roborock/i, "roborock"],
  [/dreame/i, "dreame"],
  [/ecovacs/i, "ecovacs"],
  [/irobot/i, "irobot"],
  [/dyson/i, "dyson"],
  [/xiaomi|mijia/i, "xiaomi"],
  [/narwal/i, "narwal"],
  [/eufy|anker/i, "eufy"],
];
// Brand of the integration of a device: the one of PLATFORMS, the manufacturer's over Matter ("matter" when unknown),
// the one of the model name over Valetudo ("valetudo" when unknown).
export const platformBrand = (dev) => {
  if (dev.platform === "matter") return MATTER_MANUFACTURERS.find(([re]) => re.test(dev.manufacturer || ""))?.[1] ?? "matter";
  if (dev.platform === "valetudo") return MATTER_MANUFACTURERS.find(([re]) => re.test(dev.model || ""))?.[1] ?? "valetudo";
  return PLATFORMS[dev.platform];
};
// Xiaomi Miio translation_key → the Roborock integration's, so the cards read both the same way.
// Their last clean "duration" / "area" are left aside: "clean_time" / "clean_area" hold the current
// clean while the robot works and the last one afterwards, like the Roborock cleaning_time / cleaning_area.
export const MIIO_KEYS = {
  clean_time: "cleaning_time",
  clean_area: "cleaning_area",
  total_duration: "total_cleaning_time",
  total_area: "total_cleaning_area",
  count: "total_cleaning_count",
  main_brush_left: "main_brush_time_left",
  side_brush_left: "side_brush_time_left",
  filter_left: "filter_time_left",
  sensor_dirty_left: "sensor_time_left",
  reset_vacuum_main_brush: "reset_main_brush_consumable",
  reset_vacuum_side_brush: "reset_side_brush_consumable",
  reset_vacuum_filter: "reset_air_filter_consumable",
  reset_vacuum_sensor_dirty: "reset_sensor_consumable",
};
// Dreame Vacuum translation_key → the Roborock integration's.
export const DREAME_KEYS = {
  dreame_vacuum: "_vacuum",
  battery_level: "battery",
  cleaned_area: "cleaning_area",
  cleaning_progress: "clean_percent",
  cleaning_count: "total_cleaning_count",
  total_cleaned_area: "total_cleaning_area",
  sensor_dirty_time_left: "sensor_time_left",
  mop_pad_time_left: "mop_life_time_left",
  error: "dreame_error",
  reset_main_brush: "reset_main_brush_consumable",
  reset_side_brush: "reset_side_brush_consumable",
  reset_filter: "reset_air_filter_consumable",
  reset_sensor: "reset_sensor_consumable",
};
// Ecovacs translation_key → the Roborock integration's. Its consumables are percentages (lifespan_*).
export const ECOVACS_KEYS = {
  vacuum: "_vacuum",
  stats_area: "cleaning_area",
  stats_time: "cleaning_time",
  total_stats_area: "total_cleaning_area",
  total_stats_time: "total_cleaning_time",
  total_stats_cleanings: "total_cleaning_count",
  lifespan_brush: "main_brush_life",
  lifespan_side_brush: "side_brush_life",
  lifespan_filter: "filter_life",
  lifespan_round_mop: "mop_life",
  reset_lifespan_brush: "reset_main_brush_consumable",
  reset_lifespan_side_brush: "reset_side_brush_consumable",
  reset_lifespan_filter: "reset_air_filter_consumable",
  reset_lifespan_round_mop: "reset_mop_consumable",
  error: "ecovacs_error",
  water_amount: "mop_intensity",
  work_mode: "cleaning_mode",
  station_state: "ecovacs_station",
};
// iRobot (roomba) translation_key → the Roborock integration's. Its battery sensor has no translation_key (found by
// its device class); the current clean is in the attributes of the vacuum.
export const ROOMBA_KEYS = {
  total_missions: "total_cleaning_count",
  total_cleaned_area: "total_cleaning_area",
  last_mission: "last_clean_start",
};
// iRobot Braava 240 (braava_240_ble, over Bluetooth) translation_key → the Roborock integration's. Its battery,
// cleaning_mode and total_cleaning_time keys are already the card's; the cleaning binary sensor tells a job is running.
// Its own pad_type sensor, wetness_* selects (one per pad kind) and mission counters keep their keys.
// braava_240_ble 0.4.1+ gives the vacuum entity a translation key ("braava") to translate its attributes.
export const BRAAVA_240_KEYS = { braava: "_vacuum", total_missions: "total_cleaning_count", cleaning: "in_cleaning" };
// SwitchBot (switchbot, over Bluetooth) translation_key → the card's: its vacuum has the "vacuum" key; its battery
// sensor has none (found by its device class). SwitchBot Cloud gives its vacuum no key.
export const SWITCHBOT_KEYS = { vacuum: "_vacuum" };
// Dreame Vacuum: the integration has no separate dock device, its station entities live on the robot. These
// translation keys are moved to the "dock" map so the Station section and the picture read them like a dock's.
// Its buttons sharing a key with a switch (self_clean) are keyed "<key>_button".
export const DREAME_DOCK_KEYS = [
  "self_wash_base_status",
  "auto_empty_status",
  "clean_water_tank_status",
  "dirty_water_tank_status",
  "dust_bag_status",
  "detergent_status",
  "low_water_warning",
  "drying_progress",
  "start_auto_empty_button",
  "self_clean_button",
  "manual_drying_button",
];
// Matter robot vacuum cleaners (RVC clusters) translation_key → the card's. Their battery sensor, when there is one, has
// no key (found by its device class).
export const MATTER_KEYS = { vacuum: "_vacuum", operational_state: "status", operational_error: "vacuum_error", clean_mode: "cleaning_mode" };
// Roomba+ (johnnyh1975/ha_roomba_plus, iRobot Roomba and Braava): its translation keys → the card's. Its battery
// sensor has no translation key: found by the end of its entity id (`…_battery`). The other keys (successful_missions,
// phase, tank_level…) stay as they are; its favorite buttons, without a translation key, are its routines. Its last-mission sensors keep their own keys (the current clean is in the
// vacuum's attributes, the last one in the statistics). Its map images: the live cleaning map first, then the room
// map; the raw map, floor plans and coverage heatmap are left out.
export const ROOMBA_PLUS_KEYS = {
  mission_progress: "clean_percent",
  last_mission: "last_clean_start",
  total_missions: "total_cleaning_count",
  total_cleaned_area: "total_cleaning_area",
  clean_mode: "cleaning_mode",
  error: "vacuum_error",
  filter_remaining_hours: "filter_time_left",
  brush_remaining_hours: "main_brush_time_left",
  part_edge_brush: "side_brush_time_left",
  part_dirt_bag: "dust_bag_time_left",
  reset_filter: "reset_air_filter_consumable",
  reset_brush: "reset_main_brush_consumable",
  reset_side_brush: "reset_side_brush_consumable",
  reset_clean_base_bag: "reset_dust_bag_consumable",
  // Prime robots (V4): parts counted by the cloud, in hours or in routines / evacuations, without a reset button
  prime_part_multi_surface_brush: "main_brush_time_left",
  prime_part_edge_brush: "side_brush_time_left",
  prime_part_filter: "filter_time_left",
  prime_part_dirt_bag: "dust_bag_time_left",
  prime_part_mop_pads: "mop_life_time_left",
  map: "map",
  cleaning_map: "map",
  rooms_map: "map",
};
// The iRobot integrations that report the robot's phase in the vacuum's attributes (status, error).
export const isRoomba = (dev) => dev.platform === "roomba" || dev.platform === "roomba_plus";
export const roombaPlusKey = (entityId, translationKey) => {
  if (entityId.startsWith("vacuum.")) return "_vacuum";
  if (translationKey) return ROOMBA_PLUS_KEYS[translationKey] || translationKey;
  return entityId.startsWith("sensor.") && entityId.endsWith("_battery") ? "battery" : undefined;
};
// Roomba+ map images by translation key, the live map first: the room map is a still plan.
export const roombaPlusMapRank = (translationKey) => (translationKey === "rooms_map" ? 1 : 0);
// Narwal (sjmotew/NarwalIntegration) translation_key → the card's. Its battery sensor has no key (found by its device
// class); its cleaning_area / cleaning_time keys are already the card's, the progress and the current room are in the
// vacuum's attributes. The station is a separate "<model> Dock" device (via_device of the robot): its task switches,
// its tank / bag problem binary sensors, the dust bag health and the detergent left.
export const NARWAL_KEYS = {
  vacuum: "_vacuum",
  work_mode: "cleaning_mode",
  water: "mop_intensity",
  error: "narwal_error",
  empty_dustbin: "dust_emptying",
  wash_mop: "mop_washing",
  dry_mop: "mop_drying",
  clean_water_tank: "clean_box_empty",
  sewage_tank: "dirty_box_full",
  dust_bag_health: "dust_bag_life",
  detergent_remaining: "detergent_level",
};
export const KEY_MAPS = { xiaomi_miio: MIIO_KEYS, dreame_vacuum: DREAME_KEYS, ecovacs: ECOVACS_KEYS, roomba: ROOMBA_KEYS, braava_240_ble: BRAAVA_240_KEYS, switchbot: SWITCHBOT_KEYS, matter: MATTER_KEYS, narwal: NARWAL_KEYS };
export const PENDING_MS = 45000;
export const DEFAULT_COLLAPSED = ["stats", "dock"];
