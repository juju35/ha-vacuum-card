// Pixel comparison for the screenshot script: a capture is written only when its decoded pixels differ from the
// file already there, so a run that renders the same picture (a PNG or GIF encoded to other bytes, a GIF whose
// palette came out in another order) leaves the file, and git, untouched.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

// Every frame of an image or animation as raw RGBA, with its size: { width, height, frames, data }.
export function decode(path) {
  const [width, height] = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", path])
    .toString()
    .trim()
    .split(",")
    .map(Number);
  const data = execFileSync("ffmpeg", ["-v", "error", "-i", path, "-f", "rawvideo", "-pix_fmt", "rgba", "-"], { maxBuffer: 1 << 30 });
  return { width, height, frames: data.length / (width * height * 4), data };
}

// True when the two decoded images have the same size and frame count and their pixels match within the render noise:
// - no channel of any pixel differs by more than `tolerance` levels. Two CI renders of the same GIF differ by up to
//   36 levels (anti-aliasing of a few pixels, then the per-clip palette shifting): invisible, and not a reason to
//   commit;
// - except for at most `outliers` pixels per frame, which may differ by up to `limit` levels: the anti-aliasing of a
//   thin rotating shape (the F25's dark handle) moved 1 to 3 pixels per frame by 52 to 62 levels between two runs.
// A real change of the rendering (text, shape, position, state color) moves many edge pixels by far more, and any
// pixel beyond `limit` counts as a change. SCREENSHOTS_FORCE=1 rewrites every capture (for a subtle color change
// below the tolerance).
export function samePixels(a, b, { tolerance = 48, outliers = 16, limit = 96 } = {}) {
  if (!a || !b || a.width !== b.width || a.height !== b.height || a.data.length !== b.data.length) return false;
  const frame = a.width * a.height * 4;
  let over = 0;
  for (let i = 0; i < a.data.length; i += 4) {
    if (i % frame === 0) over = 0;
    let worst = 0;
    for (let c = 0; c < 4; c++) worst = Math.max(worst, Math.abs(a.data[i + c] - b.data[i + c]));
    if (worst > limit) return false;
    if (worst > tolerance && ++over > outliers) return false;
  }
  return true;
}

// True when `fresh` (a new render) shows the same pixels as `target` (the committed file); false when the target
// does not exist yet.
export const unchanged = (fresh, target) =>
  !process.env.SCREENSHOTS_FORCE && existsSync(target) && samePixels(decode(fresh), decode(target));
