/**
 * signature-frame.ts · mmagdiel.dev
 * Draws the "signature frame": a rounded rectangle made in a single gesture.
 * It enters thick and round on the left, runs along the bottom, tapers on the
 * way up the right side and leaves thin along the top. The top left corner
 * stays open, like Magdiel's handwritten signature.
 *
 * It is computed for the exact size of each element. Do not replace it with a
 * stretched SVG: changing the ratio distorts the weight and the corners.
 *
 *   signatureFrame({ width: 200, height: 52 }).svg()  → standalone SVG (Figma, video)
 *   mountFrames()                                     → draws it on every [data-frame]
 */

export interface FrameOptions {
  width: number;
  height: number;
  /** Corner radius. Defaults to 22% of the short side, 24 at most. Cards use 16. */
  radius?: number;
  /** Weight at the start. Defaults to 10% of the short side, between 3 and 8. */
  weight?: number;
  /** Weight at the end. Defaults to 28% of the start weight, 1.5 at least. */
  endWeight?: number;
  /** Distance between outline points, in px. Higher means a lighter file. */
  step?: number;
}

type Point = [number, number];
type Segment = { length: number; start: number; at: (u: number) => { p: Point; t: Point } };

const f = (n: number) => String(Math.round(n * 100) / 100);
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function signatureFrame({ width: W, height: H, radius, weight, endWeight, step = 1.5 }: FrameOptions) {
  const short = Math.min(W, H);
  const g = weight ?? Math.max(3, Math.min(8, short * 0.1));
  const ge = endWeight ?? Math.max(1.5, g * 0.28);
  const r = radius ?? Math.min(24, short * 0.22);

  // Center line: left, bottom, right and top, inset by half the weight.
  const L = g / 2, B = H - g / 2, R = W - (g + ge) / 4, T = ge / 2 + 0.5;
  const q = Math.PI / 2;

  const line = (a: Point, b: Point): Segment => {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 0.001;
    const t: Point = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
    return { length, start: 0, at: u => ({ p: [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], t }) };
  };
  const arc = (cx: number, cy: number, from: number): Segment => ({
    length: q * r,
    start: 0,
    at: u => {
      const a = from + q * u;
      return { p: [cx + Math.cos(a) * r, cy - Math.sin(a) * r], t: [-Math.sin(a), -Math.cos(a)] };
    },
  });

  const segments = [
    line([L, T + g * 1.1], [L, B - r]),   // down the left side
    arc(L + r, B - r, 2 * q),
    line([L + r, B], [R - r, B]),         // along the bottom
    arc(R - r, B - r, 3 * q),
    line([R, B - r], [R, T + r]),         // up the right side
    arc(R - r, T + r, 0),
    line([R - r, T], [L + g * 1.15, T]),  // out along the top, left open
  ];
  let total = 0;
  for (const s of segments) { s.start = total; total += s.length; }

  // Tapers from the bottom right corner to a third of the way along the top.
  const from = segments[3].start;
  const to = segments[6].start + segments[6].length * 0.35;

  const n = Math.max(48, Math.ceil(total / step));
  const outer: string[] = [], inner: string[] = [];
  let w0 = 0, w1 = 0;
  for (let i = 0; i <= n; i++) {
    const d = (total * i) / n;
    const s = segments.find(x => d <= x.start + x.length) ?? segments[6];
    const { p, t } = s.at((d - s.start) / s.length);
    const w = (ge + (g - ge) * (1 - smooth(from, to, d))) / 2;
    outer.push(`${f(p[0] - t[1] * w)} ${f(p[1] + t[0] * w)}`);
    inner.unshift(`${f(p[0] + t[1] * w)} ${f(p[1] - t[0] * w)}`);
    if (i === 0) w0 = w;
    w1 = w;
  }

  // Filled outline with two round ends.
  const d = `M${outer.join('L')}A${f(w1)} ${f(w1)} 0 0 0 ${inner.join('L')}A${f(w0)} ${f(w0)} 0 0 0 ${outer[0]}Z`;
  // Center line, used by the mask that animates the drawing.
  const center = 'M' + segments.map((s, i) => {
    const [x, y] = s.at(1).p;
    const first = i === 0 ? s.at(0).p.map(f).join(' ') : '';
    return first + (i % 2 ? `A${f(r)} ${f(r)} 0 0 0 ` : 'L') + `${f(x)} ${f(y)}`;
  }).join('');

  return {
    d, center, length: total, weight: g, endWeight: ge,
    svg: (color = 'currentColor') =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="${d}" fill="${color}"/></svg>`,
  };
}

let count = 0;
const mounted = new WeakSet<Element>();

function mount(el: HTMLElement) {
  if (mounted.has(el)) return;
  mounted.add(el);
  const id = `frame-${++count}`;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'frame__svg frame--enter');
  svg.addEventListener('animationend', () => svg.classList.remove('frame--enter'), { once: true });
  const radius = el.dataset.frame ? Number(el.dataset.frame) : undefined;

  const paint = () => {
    // offsetWidth includes the border, so the frame covers the whole card.
    const W = el.offsetWidth, H = el.offsetHeight;
    if (!W || !H) return;
    const m = signatureFrame({ width: W, height: H, radius });
    const length = m.length + m.weight * 2;
    svg.setAttribute('width', String(W));
    svg.setAttribute('height', String(H));
    svg.innerHTML =
      `<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="${W + 40}" height="${H + 40}">` +
      `<path class="frame__mask" d="${m.center}" fill="none" stroke="#fff" stroke-width="${m.weight * 2}" stroke-linecap="round" ` +
      `stroke-dasharray="${length} ${length * 2}" style="--frame-length:${length}"/></mask></defs>` +
      `<path d="${m.d}" fill="currentColor" mask="url(#${id})"/>`;
  };
  paint();
  el.append(svg);
  new ResizeObserver(paint).observe(el);
}

/** Draws the frame on every [data-frame]. Safe to call more than once. */
export function mountFrames(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-frame]').forEach(mount);
}
