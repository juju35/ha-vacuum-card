import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { gifs, shots } from "../scripts/screenshot-list.mjs";

const twinOf = (list, s) => list.find((t) => t.file === `${s.file}-${s.theme === "light" ? "dark" : "light"}`);
const rest = ({ file, theme, ...r }) => r;

for (const [kind, list] of [
  ["screenshot", shots],
  ["animation", gifs],
]) {
  test(`every ${kind} has a twin in the other theme showing the same state`, () => {
    const paired = new Set();
    for (const s of list) {
      if (paired.has(s.file)) continue;
      const twin = twinOf(list, s);
      assert.ok(twin, `${s.file} has no ${s.theme === "light" ? "-dark" : "-light"} twin`);
      assert.notEqual(twin.theme, s.theme, `${s.file} and ${twin.file} use the same theme`);
      // Same card, config, mock states and clicks: only the theme may change.
      assert.deepEqual(rest(twin), rest(s), `${twin.file} does not show the same state as ${s.file}`);
      paired.add(s.file).add(twin.file);
    }
    assert.equal(paired.size, list.length);
  });
}

// Only orphans fail: a capture just added to the list is committed by the Screenshots workflow after the first push.
test("every file in screenshots/ is rendered by the screenshot script", () => {
  const rendered = new Set([...shots.map((s) => `${s.file}.png`), ...gifs.map((g) => `${g.file}.gif`)]);
  const files = readdirSync(new URL("../screenshots/", import.meta.url));
  assert.deepEqual(files.filter((f) => !rendered.has(f)), []);
});

// The screenshot script rewrites a capture only when its decoded pixels change (see scripts/pixels.mjs).
test("captures are compared by their pixels, with a rounding tolerance, size and frame count included", async () => {
  const { samePixels } = await import("../scripts/pixels.mjs");
  const img = (w, h, bytes) => ({ width: w, height: h, frames: bytes.length / (w * h * 4), data: Uint8Array.from(bytes) });
  const a = img(1, 2, [10, 20, 30, 255, 40, 50, 60, 255]);
  assert.equal(samePixels(a, img(1, 2, [10, 20, 30, 255, 40, 50, 60, 255])), true, "same pixels, other bytes on disk");
  assert.equal(samePixels(a, img(1, 2, [12, 19, 30, 255, 40, 50, 61, 255])), true, "encoder rounding");
  // Two CI renders of the same GIF differed by up to 36 levels (dyson-cleaning-light.gif: anti-aliasing, then the
  // palette shifting), with no visible change.
  assert.equal(samePixels(a, img(1, 2, [46, 20, 30, 255, 40, 14, 60, 255])), true, "CI render noise");
  assert.equal(samePixels(a, img(1, 2, [10, 20, 30, 255, 40, 50, 160, 255])), false, "a visible change");
  // Beyond the tolerance, a pixel is a change unless it is one of the few anti-aliasing outliers a frame may have
  // (next test): a faint real change spans more pixels than that.
  assert.equal(samePixels(a, img(1, 2, [10, 20, 30, 255, 40, 50, 110, 255]), { outliers: 0 }), false, "a faint but real change");
  assert.equal(samePixels(a, img(2, 1, [10, 20, 30, 255, 40, 50, 60, 255])), false, "another size");
  assert.equal(samePixels(a, img(1, 2, [10, 20, 30, 255, 40, 50, 60, 255, 10, 20, 30, 255, 40, 50, 60, 255])), false, "another frame count");
  assert.equal(samePixels(a, undefined), false);
});

// The F25's thin rotating handle: its anti-aliasing moved 1 to 3 pixels per frame by 52 to 62 levels between two runs
// of the same GIF. A few such pixels per frame are noise; many of them, or one beyond the limit, are a change.
test("captures allow a few anti-aliasing outliers per frame, not a real change", async () => {
  const { samePixels } = await import("../scripts/pixels.mjs");
  const W = 10, H = 10, FRAMES = 2;
  const base = () => ({ width: W, height: H, frames: FRAMES, data: new Uint8Array(W * H * 4 * FRAMES).fill(100) });
  // `n` pixels of frame `f` moved by `delta` levels on their red channel.
  const moved = (n, delta, f = 0) => {
    const img = base();
    for (let p = 0; p < n; p++) img.data[f * W * H * 4 + p * 4] = 100 + delta;
    return img;
  };
  assert.equal(samePixels(base(), moved(3, 62)), true, "F25 handle: 3 pixels by 62 levels");
  assert.equal(samePixels(base(), moved(16, 62, 1)), true, "up to 16 outliers in a frame");
  const both = moved(16, 62, 0);
  for (let p = 0; p < 16; p++) both.data[W * H * 4 + p * 4] = 162;
  assert.equal(samePixels(base(), both), true, "the outliers are counted per frame");
  assert.equal(samePixels(base(), moved(17, 62)), false, "17 outliers in a frame: a change");
  assert.equal(samePixels(base(), moved(1, 97)), false, "one pixel beyond the limit: a change");
  assert.equal(samePixels(base(), moved(100, 40)), true, "every pixel within the tolerance");
});

test("the screenshot script writes a capture only through the pixel comparison", () => {
  const src = readFileSync(new URL("../scripts/screenshots.mjs", import.meta.url), "utf8");
  assert.match(src, /from "\.\/pixels\.mjs"/);
  // No capture goes straight to screenshots/: Playwright and ffmpeg write to a temporary file first.
  assert.doesNotMatch(src, /path:\s*`\$\{root\}screenshots\//);
  assert.doesNotMatch(src, /const out = `\$\{root\}screenshots\//);
  assert.match(src, /unchanged\(/);
});
