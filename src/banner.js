// ---------------------------------------------------------------------------
// Shared styles
// ---------------------------------------------------------------------------
import { ROOM_STYLE } from "./room-scene.js";

// ---------------------------------------------------------------------------
// Illustrated header ("banner", 90 px): the title on the wall of a living room at the left, the card's own picture of
// the device drawn big at the right (with its dock or Clean Base when it has one, animated by what it does), on a
// 10 px parquet strip edge to edge. Day or night: illustration_theme, else Home Assistant's dark theme alone (a light
// theme keeps the day picture after sunset).
// ---------------------------------------------------------------------------
export const vcIsNight = (hass, config) => {
  const theme = config?.illustration_theme;
  if (theme === "night") return true;
  if (theme === "day") return false;
  return !!hass?.themes?.darkMode;
};
// The living room, 230 × 90 (x 200 to 430, its floor at y 80), at the right of the banner and fading in after the text: a
// window, a sofa with a cat, a floor lamp (lit at night) and a soft light behind the device. `scene`: what the device does —
// `out` on the floor: a rug and crumbs before it; `error`: a red light and a warning sign.
// `bare`: without the furniture, when another room is drawn behind (`room_type`). No id inside: several cards on a
// page cannot clash.
// The window, the sofa and its cat, the lamp.
const vcLivingRoom = (k, night) => `<rect x="225.5" y="11.5" width="37" height="37" rx="1.5" fill="${k("#fff", "#8b95a6")}"/><rect x="228" y="14" width="32" height="32" fill="${k("#b7dff8", "#1f3255")}"/><svg x="228" y="14" width="32" height="32" viewBox="228 14 32 32">${night ? `<circle cx="250.4" cy="22.96" r="9.6" fill="${k("#ffdf70", "#dfe8ff")}" opacity="${k("0.26", "0.14")}"/><circle cx="250.4" cy="22.96" r="3.2" fill="#f1ecd2"/><g fill="#d6cfae" opacity=".8"><circle cx="248.4" cy="21.46" r="0.77"/><circle cx="252.6" cy="24.36" r="0.96"/><circle cx="249.8" cy="26.36" r="0.48"/></g>` : `<circle cx="251.04" cy="23.6" r="10.8" fill="${k("#ffdf70", "#dfe8ff")}" opacity="${k("0.26", "0.14")}"/><circle cx="251.04" cy="23.6" r="3.6" fill="#ffb400"/>`}<g transform="translate(237.6 27.44) scale(0.32)"><g fill="${k("#e7f0f9", "#485c7e")}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g><path d="M-15 -6a9 9 0 0 1 9 -7M-1 -17a11 11 0 0 1 9 -2.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="${k("1", "0.22")}"/><path d="M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6" stroke="${k("#b7cfe6", "#2c3c5b")}" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".75"/></g><path d="M228 40.24q9.6 -5.76 19.2 -1.6t16 0V46H228Z" fill="${k("#8ccb6d", "#1f4a3a")}"/></svg><path d="M244 14V46M228 30H260" stroke="${k("#fff", "#8b95a6")}" stroke-width="1.7"/><rect x="223.5" y="48" width="41" height="2.4" rx="1" fill="${k("#e6e9ee", "#717b8c")}"/><rect x="219" y="8" width="50" height="1.8" rx=".9" fill="${k("#9a7650", "#6b5a48")}"/><path d="M221 9.5h10q-1 19.2 -5 41h-5Z" fill="${k("#cfd9ea", "#5b6684")}"/><path d="M224 10v40M227 10q0 16 -2 39" stroke="#000" stroke-width=".7" opacity=".14" fill="none"/><path d="M267 9.5h-10q1 19.2 5 41h5Z" fill="${k("#cfd9ea", "#5b6684")}"/><path d="M264 10v40M261 10q0 16 2 39" stroke="#000" stroke-width=".7" opacity=".14" fill="none"/><rect x="272" y="16" width="20" height="15" fill="${k("#fff", "#a5aebf")}" rx="0.8" stroke="#c99a68" stroke-width="1.5"/><path d="M274 29l5 -7l4 4l3 -3l4 6Z" fill="#8fcb9f"/><g transform="translate(232 80) scale(0.92)"><ellipse cx="35" cy="0" rx="38" ry="2" fill="#000" opacity=".16"/><path d="M8 -4v4M62 -4v4" stroke="${k("#7a5438", "#3c2b20")}" stroke-width="2.6" stroke-linecap="round"/><path d="M8 -28Q8 -33 13 -33H57Q62 -33 62 -28V-10H8Z" fill="${k("#bdb6e5", "#706da2")}"/><path d="M35 -32V-15" stroke="${k("#938ac6", "#494773")}" stroke-width="1"/><rect x="8" y="-17" width="54" height="10" rx="2.5" fill="${k("#c9c3ec", "#7d7ab0")}"/><path d="M35 -17v10M10 -7.5H60" stroke="${k("#938ac6", "#494773")}" stroke-width="1"/><path d="M0 -18Q0 -23 5 -23Q10 -23 10 -18V-4H2Q0 -4 0 -6ZM60 -18Q60 -23 65 -23Q70 -23 70 -18V-6Q70 -4 68 -4H60Z" fill="${k("#bdb6e5", "#706da2")}" stroke="${k("#938ac6", "#494773")}" stroke-width=".7"/><rect x="13" y="-28" width="13" height="12" rx="2.5" fill="#ffd166" transform="rotate(-8 19 -22)" opacity="${k("1", "0.75")}"/></g><path d="M260 51.5q-1.6 -6.5 4 -7.2l.8 -4l2.4 2.4h3.2l2.4 -2.4l.8 4.8q2.4 1.6 1.6 6.4Z" fill="#4a5260"/><circle cx="267" cy="45.5" r="0.7" fill="#ffd257"/><circle cx="271" cy="45.5" r="0.7" fill="#ffd257"/>${night ? '<circle cx="322" cy="24" r="17" fill="#ffd98a" opacity=".2"/>' : ""}<path d="M322 80V26M315 80h14" stroke="${k("#8b98a8", "#aeb8c6")}" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M312 27L316 13H328L332 27Z" fill="${k("#f3dcae", "#ffd98a")}"/>`;
export const vcSceneSvg = (night, scene = {}) => {
  const k = (day, dark) => (night ? dark : day);
  return `<svg class="vc-room" viewBox="200 0 230 90" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
${scene.bare ? "" : vcLivingRoom(k, night)}
    <g fill="${scene.error ? k("#ff8f80", "#ff7a6b") : k("#fff", "#dfe6ff")}" opacity="${scene.error ? k(".14", ".09") : k(".2", ".06")}"><ellipse cx="382" cy="46" rx="66" ry="46"/><ellipse cx="382" cy="48" rx="54" ry="37"/><ellipse cx="382" cy="50" rx="42" ry="28"/></g>
    ${scene.out ? `<ellipse cx="376" cy="83" rx="54" ry="5" fill="${k("#8fd0c4", "#4f8a80")}"/><ellipse cx="376" cy="83" rx="47" ry="3.5" fill="none" stroke="#fff" opacity=".75"/><g fill="${k("#a87447", "#e0b27c")}"><circle cx="316" cy="81" r="1.4"/><circle cx="309" cy="79" r="1.2"/><circle cx="303" cy="82" r="1.4"/><circle cx="312" cy="84.5" r="1.2"/></g>` : ""}
  </svg>`;
};
// The warning sign, over the device's corner.
export const vcSignSvg = () => `<svg class="vc-sign" viewBox="-11 -11 22 21" aria-hidden="true"><path d="M0 -8l9 15h-18Z" fill="#e5383b" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/><path d="M0 -2.5v4.5M0 4.7v.1" stroke="#fff" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// Size and right edge of the device in the 230 × 90 scene, by kind of picture: a robot with its dock or Clean Base
// (square drawing; every brand the same size), a robot on the floor, an upright wet-dry vacuum, any other picture.
export const VC_TARGETS = { base: [104, 74, 224], floor: [96, 46, 222], tall: [60, 77, 218], other: [92, 72, 224] };
export const VC_FLOOR = 82;
export const VC_PICTURES = new Map();
export const vcPct = (v) => `${+(v * 100).toFixed(2)}%`;
// Position of a picture in the scene (percent of the scene), its drawing standing on the floor.
export const vcPlace = (pic) => {
  let p = VC_PICTURES.get(pic);
  if (!p) {
    p = {};
    const head = "data:image/svg+xml,";
    if (String(pic).startsWith(head)) {
      const svg = decodeURIComponent(pic.slice(head.length));
      const num4 = (re) => re.exec(svg)?.[1].trim().split(/\s+/).map(Number);
      p.vb = num4(/viewBox="([^"]+)"/);
      p.box = num4(/data-box="([^"]+)"/);
    }
    VC_PICTURES.set(pic, p);
  }
  let left, top, w, h;
  if (p.vb?.length === 4) {
    const [, , W, H] = p.vb;
    const [x0, y0, x1, y1] = p.box?.length === 4 ? p.box : [0, 0, W, H];
    const [bw, bh, right] = VC_TARGETS[W === H ? "base" : H > W * 1.5 ? "tall" : "floor"];
    const s = Math.min(bw / (x1 - x0), bh / (y1 - y0));
    left = right - x1 * s;
    top = VC_FLOOR - y1 * s;
    w = W * s;
    h = H * s;
  } else {
    const [bw, bh, right] = VC_TARGETS.other;
    [left, top, w, h] = [right - bw, VC_FLOOR - bh, bw, bh];
  }
  return `left:${vcPct(left / 230)};top:${vcPct(top / 90)};width:${vcPct(w / 230)};height:${vcPct(h / 90)}`;
};

// The picture fades in right of the header's text, whatever its length and the card's width: --sf0 and --sf1 are where
// the fade starts and ends in the picture. `limit`: the share of the picture the text may cover at most.
export const fitScene = (root, text, limit) => {
  const banner = root?.querySelector?.(".banner");
  const box = banner?.querySelector?.(".vc-scene")?.getBoundingClientRect?.();
  if (!box?.width || !banner.style?.setProperty) return;
  let end = 0;
  for (const n of banner.querySelectorAll(text)) {
    const range = document.createRange();
    range.selectNodeContents(n);
    end = Math.max(end, Math.min(n.getBoundingClientRect().right, range.getBoundingClientRect().right));
  }
  const from = Math.round(Math.min(Math.max(end - box.left - 4, 0), box.width * limit));
  banner.style.setProperty("--sf0", `${from}px`);
  banner.style.setProperty("--sf1", `${from + Math.round(box.width * 0.15)}px`);
};
export const BANNER_STYLE = `${ROOM_STYLE}
  .banner { position: relative; overflow: hidden; height: 90px; background: linear-gradient(#fff, #fff) 0 calc(100% - 10px) / 100% 6px no-repeat, linear-gradient(#fdf4e7, #f3e2ca); color: #0d2a45; --vc-scene-w: min(200px, 58%); }
  .banner.night { background: linear-gradient(#5d6580, #5d6580) 0 calc(100% - 10px) / 100% 6px no-repeat, linear-gradient(#3a3f52, #4b5168); color: #fff; }
  /* --vc-scene-w is the width the text leaves the picture, which fades in after it (--sf0, --sf1: see fitScene). */
  .vc-scene { position: absolute; right: 0; bottom: 0; width: 230px; height: 90px; overflow: hidden;
              -webkit-mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px), #000 calc(100% - var(--sf2, 0px)), transparent); mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px), #000 calc(100% - var(--sf2, 0px)), transparent); }
  .vc-room { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  .vc-dev { position: absolute; }
  .vc-sign { position: absolute; left: 50.5%; top: 34%; width: 27px; animation: vc-sign 1.6s ease-in-out infinite; }
  @keyframes vc-sign { 50% { opacity: .45; } }
  @media (prefers-reduced-motion: reduce) { .vc-sign { animation: none; } }
  .vc-dev .picture { width: 100%; height: 100%; }
  .vc-dev .picture img { width: 100%; height: 100%; max-width: none; max-height: none; object-fit: contain; object-position: 50% 100%;
                         filter: drop-shadow(0 2px 3px rgba(0,0,0,.16)); }
  /* Parquet strip under the whole banner, edge to edge. */
  .vc-ground { position: absolute; left: 0; right: 0; bottom: 0; height: 10px;
               background: linear-gradient(#b98a5c, #b98a5c) 0 0 / 100% 1px no-repeat, repeating-linear-gradient(90deg, #dcb077 0 40px, #c79a5f 40px 41px); }
  .night .vc-ground { background: linear-gradient(#6b5335, #6b5335) 0 0 / 100% 1px no-repeat, repeating-linear-gradient(90deg, #5b4630 0 40px, #4a3825 40px 41px); }
  .htext { position: absolute; left: 12px; top: 0; bottom: 10px; right: calc(var(--vc-scene-w) + 4px); display: flex; align-items: center; gap: 10px; min-width: 0; }
  .htext .titles { flex: 1 1 0; min-width: 0; }
  .htext .name { font-size: 16px; }
  .line2 { font-size: 13px; line-height: 18px; color: #3b5b78; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .night .line2 { color: rgba(255,255,255,.78); }
  :host([hide-subtitle]) .line2 { display: none; }
  /* Status pill on a frosted tint of the state colour (placement: see _fitPill). */
  .banner .chip { flex: none; max-width: none; line-height: 16px; background: color-mix(in srgb, var(--c, var(--vc-ok)) 18%, rgba(255,255,255,.78));
                  color: color-mix(in srgb, var(--c, var(--vc-ok)) 45%, #0d2a45); }
  .banner.night .chip { background: color-mix(in srgb, var(--c, var(--vc-ok)) 30%, rgba(8,18,38,.55)); color: color-mix(in srgb, var(--c, var(--vc-ok)) 35%, #ffffff); }
  .banner .chip .dot { width: 7px; height: 7px; }
  /* Same colour as the header icon: at rest (docked, charging) neutral grey. */
  .banner .chip.ok { --c: var(--vc-idle); }
  .banner .chip.active { --c: var(--state-vacuum-active-color, var(--vc-active)); }
  /* The detail button (mini card) sits at the top right: the scene steps aside. */
  .banner:has(> .zoom) .vc-scene { right: 26px; --sf2: 14px; }
  .line2 .sub { font-size: inherit; color: inherit; }
  /* The round icon on a light glass disc; its color is the device's state (see .type-icon). */
  .banner .type-icon { background: rgba(255,255,255,.62); box-shadow: inset 0 0 0 1px rgba(47,128,237,.18); }
  .banner.night .type-icon { background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.14); }
  .banner .type-icon .icon.type, .banner .type-icon:is(.ok, .warn, .crit, .idle, .active) .icon.type { fill: var(--vc-tint); }
  .banner .type-icon .logo { background: #fff; box-shadow: 0 0 0 1px rgba(13,42,69,.16), 0 1px 3px rgba(13,42,69,.18); }
  .banner .zoom { position: absolute; top: 5px; right: 5px; margin: 0; z-index: 2; color: #33506b; background: rgba(255,255,255,.55);
                  box-shadow: inset 0 0 0 1px rgba(255,255,255,.7); backdrop-filter: blur(4px); }
  .banner.night .zoom { color: #fff; background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.2); }
  .banner .zoom:hover { background: rgba(255,255,255,.75); color: #33506b; }
  .banner.night .zoom:hover { background: rgba(255,255,255,.22); color: #fff; }
  /* Narrow card (a mini card on 6 columns): the scene is drawn at 75 % and takes less room, the title keeps more; too
     narrow for the scene beside the title, the wall and the parquet alone stay. */
  @container (max-width: 340px) { .vc-scene { width: 172.5px; height: 67.5px; } }
  @container (max-width: 300px) { .banner { --vc-scene-w: 44%; } }
  @container (max-width: 200px) { .vc-scene { display: none; } .htext { right: 36px; } }
`;
