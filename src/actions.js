import { isValetudoSegments, valetudoSegments, valetudoSensor } from "./helpers.js";

// Rooms as { id, name }, with a string id (the one of data-room) and a name ("#id" when it has none).
export const roomItems = (rooms) =>
  (Array.isArray(rooms) ? rooms : [])
    .filter((r) => r && r.id !== undefined && r.id !== null && r.id !== "")
    .map((r) => ({ id: String(r.id), name: r.name ? String(r.name) : `#${r.id}` }));
export const sortRooms = (rooms) => roomItems(rooms).sort((a, b) => a.name.localeCompare(b.name));

// Valetudo's MQTT identifier: the one of its device in Home Assistant.
const valetudoIdentifier = (dev, hass) => (hass?.devices?.[dev?.id]?.identifiers || []).find(([domain]) => domain === "mqtt")?.[1];

// Room (segment) cleaning per integration: `clean` gives the service call [domain, service, data] for the selected
// room ids; the rooms are listed by a service (`service`, Roborock), read from the vacuum (`attribute`) or, for an
// integration that cannot list them (Xiaomi Miio), given by the `rooms` option. `passes` marks the integrations whose
// room cleaning takes a number of passes (sent only above 1, so a single pass stays the integration's default call).
// `attribute` and `clean` also get the context of the card ({ dev, hass, config }) as their last argument. The room ids
// are sent as numbers, or as strings when `stringIds` is set. `admin` marks a cleaning only an admin user can run.
export const ROOM_ADAPTERS = {
  roborock: {
    service: "get_maps",
    passes: true,
    clean: (entity_id, segments, passes = 1) => [
      "vacuum",
      "send_command",
      { entity_id, command: "app_segment_clean", params: [passes > 1 ? { segments, repeat: passes } : { segments }] },
    ],
  },
  // Valetudo: the rooms are the segments of its map segments sensor (id → name), cleaned by its MQTT command
  // <prefix>/<identifier>/MapSegmentationCapability/clean/set, the identifier being the one of the device in Home
  // Assistant. The topic prefix is "valetudo" unless it was changed in Valetudo (valetudo_topic_prefix option).
  // mqtt.publish is an admin action: `admin` keeps the room selector away from the other users. No identifier, no room.
  valetudo: {
    attribute: (vac, { dev, hass } = {}) =>
      dev && valetudoIdentifier(dev, hass) ? valetudoSegments(valetudoSensor(dev, hass?.states, isValetudoSegments)) : [],
    admin: true,
    passes: true,
    stringIds: true,
    clean: (entity_id, segments, passes = 1, { dev, hass, config } = {}) => {
      const identifier = valetudoIdentifier(dev, hass);
      const prefix = config?.valetudo_topic_prefix || "valetudo";
      const payload = { segment_ids: segments.map(String), customOrder: true };
      if (passes > 1) payload.iterations = passes;
      return ["mqtt", "publish", { topic: `${prefix}/${identifier}/MapSegmentationCapability/clean/set`, payload: JSON.stringify(payload) }];
    },
  },
  // Eufy: `segments` (or `rooms`) is the list of the current map's rooms, cleaned with the settings of the robot.
  robovac_mqtt: {
    attribute: (vac) => [vac?.attributes?.segments, vac?.attributes?.rooms].find((l) => Array.isArray(l) && l.length) || [],
    clean: (entity_id, room_ids) => ["vacuum", "send_command", { entity_id, command: "room_clean", params: { room_ids } }],
  },
  xiaomi_miio: { clean: (entity_id, segments) => ["xiaomi_miio", "vacuum_clean_segment", { entity_id, segments }] },
  // Dreame Vacuum: `rooms` is { map name: [{ id, name, … }] }, the current map being `selected_map`.
  dreame_vacuum: {
    attribute: (vac) => {
      const rooms = vac?.attributes?.rooms;
      if (Array.isArray(rooms)) return rooms;
      if (!rooms || typeof rooms !== "object") return [];
      const map = rooms[vac.attributes.selected_map] ?? Object.values(rooms)[0];
      return Array.isArray(map) ? map : [];
    },
    passes: true,
    clean: (entity_id, segments, passes = 1) => [
      "dreame_vacuum",
      "vacuum_clean_segment",
      passes > 1 ? { entity_id, segments, repeats: passes } : { entity_id, segments },
    ],
  },
};

// Numbers of passes offered by the room selector.
export const ROOM_PASSES = [1, 2, 3];

// Key of the enlarged map's next frame in _mapNext (map ids are entity ids, which never look like this).
export const ZOOM_KEY = "#zoom";

// VacuumEntityFeature bits of the vacuum's supported_features attribute.
export const VACUUM_FEATURES = { pause: 4, stop: 8, return_home: 16, fan_speed: 32, locate: 512 };

// Clicks that send a command to the vacuum (or open the room list to send one).
export const VACUUM_ACTIONS = new Set(["start", "open_rooms", "pause", "stop", "return_to_base", "locate", "clean_rooms", "clean_all"]);

// Elements a click acts on, and how one is told from the others across renders (see _focusedSpot).
export const FOCUS_SELECTOR = "[data-action], [data-entity]";
export const focusKey = (el) => {
  const data = Object.entries({ ...el.dataset });
  return data.length ? `${el.tagName}|${JSON.stringify(data)}` : "";
};
