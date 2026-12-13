// Back From Leave explained: pure function of time. window.seek(t) paints frame t (see lib/motion.js).
// Timing is in beats (u, 0.5 s each at 120 bpm); docs/shotlist.md is the plan this file follows.
// Every screen is a real screenshot of the app (assets/shots/), framed and moved, never redrawn.
import * as M from './lib/motion.js';

const { W, H, E, prog, lerp, clamp, springU, springKeys, SPRING, wobble, font, fill, rrect, shake, kf } = M;

const C = { ink: '#18181B', paper: '#F6F7F9', red: '#ED1C24', green: '#16A34A', grey: '#71717A', white: '#FFFFFF', dim: '#A1A1AA' };
const F = 'Display';
const SRC_W = 1170; // screenshot width (390 css px at 3x)

// ---------------------------------------------------------------- sound: every accent on the grid
const HITS = [
  [0, 'hook 387', 'impact'], [0.25, 'digit', 'tick'], [0.5, 'digit', 'tick'],
  [4, 'phone rises', 'whoosh', { len: 0.5 }], [6, 'notif 1', 'blip', { pitch: 'E6' }], [7, 'notif 2', 'blip', { pitch: 'E6' }], [8, 'notif 3', 'blip', { pitch: 'G6' }],
  
  [12, 'list 1', 'thud'], [14, 'list 2', 'tick'], [16, 'list 3', 'tick'], [18, 'list 4: 270 min', 'sub', { len: 0.8 }],
  [24, 'drop: the idea', 'riser', { len: 1.5 }], [24, 'logo lands', 'impact'], [26, 'subtitle', 'whoosh', { len: 0.4 }], [27.5, 'red bar', 'tick'],
  [32, 'ask once', 'whoosh', { len: 0.5 }], [35, 'typing', 'type', { n: 10, len: 1.4 }], [37, 'send', 'click'],
  [40, 'scan', 'whoosh', { len: 0.4, from: 2400, to: 600 }], [46, 'scan done', 'bell', { pitch: 'D6' }],
  [48, 'relief', 'impact'], [50, 'count down', 'whoosh', { len: 0.6, from: 3000, to: 400 }], [53, 'lands on 8', 'bell', { pitch: 'A6' }],
  [56, 'inbox', 'whoosh', { len: 0.4 }], [58, 'lift', 'pop', { pitch: 'A5' }],
  [64, 'plan', 'whoosh', { len: 0.4, pan: 0.3 }], [66, 'lift', 'pop', { pitch: 'B5' }],
  [72, 'replies', 'whoosh', { len: 0.4 }], [74, 'lift', 'pop', { pitch: 'C#6' }],
  [80, 'meetings', 'whoosh', { len: 0.4, pan: 0.3 }], [82, 'lift', 'pop', { pitch: 'D6' }],
  [88, 'assistant', 'whoosh', { len: 0.4 }], [90, 'lift', 'pop', { pitch: 'E6' }],
  [96, 'time back', 'whoosh', { len: 0.4, pan: 0.3 }], [98, 'bar falls', 'whoosh', { len: 0.6, from: 2600, to: 500 }], [100, '15 min', 'bell', { pitch: 'F#6' }],
  [104, 'control', 'thud'], [106, 'check 1', 'blip', { pitch: 'D6' }], [108, 'check 2', 'blip', { pitch: 'F#6' }], [110, 'check 3', 'blip', { pitch: 'A6' }],
  [112, 'end card', 'impact'], [113, 'logo', 'bell', { pitch: 'D6' }],
];

// ---------------------------------------------------------------- helpers
const X0 = 84;               // left margin of the headline column
const TOPY = 300;            // first headline baseline zone (safe area starts at 250)

// Word-by-word headline. A word starting with * is red, with + is green.
function words(ctx, lines, o) {
  const { x = X0, y = TOPY, size = 100, u, u0, step = 0.16, color = C.ink, weight = 800, uOut, align = 'left', lh = 1.06, track = -0.03 } = o;
  const f = font(size, weight, F);
  ctx.font = f; ctx.letterSpacing = `${track * size}px`; ctx.textAlign = 'left';
  const sp = ctx.measureText(' ').width;
  let i = 0;
  const pOut = uOut != null ? E.inCubic(prog(u, uOut, uOut + 0.6)) : 0;
  lines.forEach((line, li) => {
    const ws = line.split(' ').map((w) => {
      const col = w[0] === '*' ? C.red : w[0] === '+' ? C.green : color;
      const s = w.replace(/^[*+]/, '');
      return { s, col, w: ctx.measureText(s).width };
    });
    const tw = ws.reduce((a, b) => a + b.w, 0) + sp * (ws.length - 1);
    let cx = align === 'center' ? x - tw / 2 : x;
    const by = y + size + li * size * lh;
    ws.forEach((w) => {
      const k = springU(u, u0 + i * step, SPRING.snappy);
      i++;
      if (k > 0) {
        ctx.globalAlpha = clamp(k * 1.4) * (1 - pOut);
        ctx.fillStyle = w.col;
        ctx.fillText(w.s, cx, by + (1 - k) * size * 0.55 - pOut * size * 0.9);
        ctx.globalAlpha = 1;
      }
      cx += w.w + sp;
    });
  });
  ctx.letterSpacing = '0px';
}

function kicker(ctx, str, u, u0, color = C.red, y = 268) {
  const k = E.outCubic(prog(u, u0, u0 + 0.8));
  if (k <= 0) return;
  ctx.save();
  ctx.font = font(34, 800, F); ctx.letterSpacing = '5px'; ctx.fillStyle = color; ctx.globalAlpha = k;
  ctx.fillText(str, X0 + (1 - k) * -30, y);
  ctx.fillRect(X0, y + 18, 60 * k, 5);
  ctx.restore();
}

// A phone: dark bezel, screen shows the screenshot fit to its width; cam = { sy (source y), zoom, fx }.
// Returns a mapper from source rect -> canvas rect so a region can be lifted out of the screen.
function phone(ctx, img, o) {
  const { cx = W / 2, top = 660, w = 760, h = 1500, sy = 0, zoom = 1, fx = 0.5, rot = 0 } = o;
  const b = 20, x = cx - w / 2, sx = x + b, sw = w - 2 * b, st = top + b, sh = h - 2 * b;
  const s = (sw / SRC_W) * zoom;
  const srcX = clamp(fx * SRC_W - sw / s / 2, 0, SRC_W - sw / s);
  ctx.save();
  if (rot) { ctx.translate(cx, top + h / 2); ctx.rotate(rot); ctx.translate(-cx, -(top + h / 2)); }
  ctx.shadowColor = 'rgba(0,0,0,0.28)'; ctx.shadowBlur = 60; ctx.shadowOffsetY = 24;
  rrect(ctx, x, top, w, h, 84); ctx.fillStyle = '#0B0B0D'; ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.save(); rrect(ctx, sx, st, sw, sh, 66); ctx.clip();
  ctx.fillStyle = C.paper; ctx.fillRect(sx, st, sw, sh);
  if (img) ctx.drawImage(img, srcX, sy, sw / s, sh / s, sx, st, sw, sh);
  ctx.restore();
  // speaker notch
  rrect(ctx, cx - 70, st + 18, 140, 34, 17); ctx.fillStyle = '#0B0B0D'; ctx.fill();
  ctx.restore();
  return ([rx, ry, rw, rh]) => [sx + (rx - srcX) * s, st + (ry - sy) * s, rw * s, rh * s];
}

// Lift a source region out of the screen: grows from its place in the phone to a target box.
function lift(ctx, img, region, from, to, k) {
  if (k <= 0) return;
  const r = from.map((v, i) => lerp(v, to[i], k));
  ctx.save();
  ctx.shadowColor = `rgba(24,24,27,${0.3 * clamp(k)})`; ctx.shadowBlur = 70 * k; ctx.shadowOffsetY = 30 * k;
  rrect(ctx, r[0], r[1], r[2], r[3], 30 * (r[2] / to[2])); ctx.fillStyle = C.white; ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.clip();
  ctx.drawImage(img, region[0], region[1], region[2], region[3], r[0], r[1], r[2], r[3]);
  ctx.restore();
  ctx.save(); rrect(ctx, r[0], r[1], r[2], r[3], 30 * (r[2] / to[2]));
  ctx.lineWidth = 6; ctx.strokeStyle = C.red; ctx.globalAlpha = clamp(k); ctx.stroke(); ctx.restore();
}
// target box centred horizontally, keeping the region's aspect, at width w and top y
const box = (region, w, y) => [(W - w) / 2, y, w, (w * region[3]) / region[2]];

function arrow(ctx, x, y, len, th, color, k = 1) {
  if (k <= 0) return;
  const l = len * k;
  ctx.save(); ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(x, y - th / 2); ctx.lineTo(x + l - th * 1.4, y - th / 2); ctx.lineTo(x + l - th * 1.6, y - th * 1.5);
  ctx.lineTo(x + l, y); ctx.lineTo(x + l - th * 1.6, y + th * 1.5); ctx.lineTo(x + l - th * 1.4, y + th / 2); ctx.lineTo(x, y + th / 2);
  ctx.closePath(); ctx.fill(); ctx.restore();
}
function check(ctx, x, y, s, color, k) {
  if (k <= 0) return;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2 * clamp(k * 1.5)); ctx.fillStyle = color; ctx.fill();
  const p = clamp(k * 2 - 0.6);
  ctx.strokeStyle = C.white; ctx.lineWidth = s * 0.22; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  const pts = [[x - s * 0.45, y + s * 0.02], [x - s * 0.12, y + s * 0.35], [x + s * 0.48, y - s * 0.3]];
  ctx.moveTo(...pts[0]);
  if (p < 0.4) ctx.lineTo(lerp(pts[0][0], pts[1][0], p / 0.4), lerp(pts[0][1], pts[1][1], p / 0.4));
  else { ctx.lineTo(...pts[1]); const q = (p - 0.4) / 0.6; ctx.lineTo(lerp(pts[1][0], pts[2][0], q), lerp(pts[1][1], pts[2][1], q)); }
  if (p > 0) ctx.stroke();
  ctx.restore();
}
const LOGO = [48, 58, 102, 102]; // the app's logo in intro.png
function logo(ctx, IMG, cx, cy, size, k = 1, rot = 0) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(k, k);
  rrect(ctx, -size / 2, -size / 2, size, size, size * 0.24); ctx.clip();
  ctx.drawImage(IMG.intro, LOGO[0] + 2, LOGO[1] + 2, LOGO[2] - 4, LOGO[3] - 4, -size / 2, -size / 2, size, size);
  ctx.restore();
}
const num = (n) => String(Math.round(n));

// ---------------------------------------------------------------- scenes
// S1 hook (0-4): 387 slams in. Then it shrinks to the corner as the phone rises (handled in S2).
function sHook(ctx, u) {
  fill(ctx, C.ink);
  ctx.save(); shake(ctx, u, 0, 18);
  const size = 470, f = font(size, 900, F);
  ctx.font = f; ctx.letterSpacing = `${-0.05 * size}px`; ctx.textAlign = 'center';
  const ds = '387'.split(''), adv = size * 0.53;
  ds.forEach((d, i) => {
    const k = springU(u, -0.2 + i * 0.25, SPRING.bouncy);
    if (k <= 0) return;
    ctx.fillStyle = C.red;
    ctx.save(); ctx.translate(W / 2 + (i - 1) * adv, 1000 - (1 - k) * 260); ctx.scale(1, 1 + (1 - k) * 0.3);
    ctx.fillText(d, 0, 0); ctx.restore();
  });
  ctx.letterSpacing = '0px';
  ctx.restore();
  words(ctx, ['unread emails.'], { u, u0: 0.7, size: 96, color: C.white, align: 'center', x: W / 2, y: 1040 });
  words(ctx, ['Your first day back.'], { u, u0: 2, size: 56, weight: 600, color: C.dim, align: 'center', x: W / 2, y: 1170 });
}

// S2 (4-12): the real intro screen; its notification cards pop out and pile up.
const NOTIF = [[521, 566, 601, 218], [521, 784, 601, 218], [521, 1002, 601, 218]];
function sNotifs(ctx, u, IMG) {
  fill(ctx, C.ink);
  words(ctx, ['Back from *14 *days', 'of leave.'], { u, u0: 4.2, size: 104, color: C.white });
  const k = springU(u, 3.8, SPRING.gentle);
  const map = phone(ctx, IMG.intro, { top: lerp(H + 40, 700, k), w: 760, h: 1640, rot: lerp(0.08, -0.03, k) });
  // cards pop out of the screen and stack on the right, each a beat apart
  const tgt = [[90, 800], [190, 1040], [90, 1280]];
  const order = [0, 1, 2];
  tgt.forEach(([tx, ty], i) => {
    const kk = springU(u, 6 + i, SPRING.bouncy);
    if (kk <= 0) return;
    const r = NOTIF[order[i]], from = map(r), w = 800;
    ctx.save(); shake(ctx, u, 6 + i, 6);
    lift(ctx, IMG.intro, r, from, [tx, ty, w, (w * r[3]) / r[2]], kk);
    ctx.restore();
  });
}

// S3 (12-20): the weight of it, in the app's own numbers.
function sWeight(ctx, u) {
  fill(ctx, C.ink);
  kicker(ctx, 'WAITING FOR YOU', u, 12, C.dim);
  const rows = [['26', 'pending tasks'], ['12', 'meeting invitations'], ['54', 'duplicate emails'], ['270', 'minutes just to catch up']];
  rows.forEach(([n, l], i) => {
    const u0 = 12 + i * 2, k = springU(u, u0, SPRING.snappy);
    if (k <= 0) return;
    const y = 600 + i * 270, red = i === 3;
    const x = X0 - (1 - k) * 200;
    ctx.globalAlpha = clamp(k * 1.3);
    ctx.font = font(red ? 190 : 170, 900, F); ctx.letterSpacing = '-6px'; ctx.textAlign = 'left';
    ctx.fillStyle = red ? C.red : C.white; ctx.fillText(n, x, y);
    const nw = ctx.measureText(n).width; ctx.letterSpacing = '0px';
    ctx.font = font(52, 700, F); ctx.fillStyle = red ? C.white : C.dim;
    ctx.fillText(l, x + nw + 30, y - 18);
    ctx.globalAlpha = 1;
  });
}

// S4 (20-24): the question. Zoom through the "?" into the light world.
function sQuestion(ctx, u) {
  fill(ctx, C.ink);
  const inhale = 1 - 0.04 * E.inOutSine(prog(u, 20, 23));
  const zp = prog(u, 23.2, 24);
  const z = Math.pow(60, E.inCubic(zp));
  const qx = 742, qy = 900; // inside the "?" stem, measured on the layout
  ctx.save();
  M.zoomAbout(ctx, inhale * z, qx, qy);
  words(ctx, ['What if', 'catching up', 'took *minutes?'], { u, u0: 20, step: 0.35, size: 130, color: C.white, y: 560 });
  ctx.restore();
  if (zp > 0.7) { ctx.globalAlpha = E.inCubic(prog(zp, 0.7, 1)); fill(ctx, C.paper); ctx.globalAlpha = 1; }
}

// S5 (24-32): the idea.
function sIdea(ctx, u, IMG) {
  fill(ctx, C.paper);
  const out = E.inBack(prog(u, 31.3, 32), 1.3);
  ctx.save(); ctx.translate(0, -out * 1400);
  const k = springU(u, 24, SPRING.bouncy);
  logo(ctx, IMG, W / 2, 640, 300, k, 0.25 * wobble((u - 24) * 0.5, 1.6, 4));
  // title cascade
  const f = font(102, 900, F), title = 'BACK FROM LEAVE';
  ctx.font = f; ctx.letterSpacing = '-3px';
  const tw = ctx.measureText(title).width; ctx.letterSpacing = '0px';
  let x = W / 2 - tw / 2;
  [...title].forEach((ch, i) => {
    ctx.font = f; ctx.letterSpacing = '-3px';
    const adv = ctx.measureText(ch).width; ctx.letterSpacing = '0px';
    const kk = springU(u, 24.6 + i * 0.06, SPRING.bouncy);
    if (kk > 0) M.glyph(ctx, ch, x + adv / 2, 990 + (1 - kk) * 90, f, C.ink, 1, kk);
    x += adv;
  });
  words(ctx, ['Your AI return-to-work', 'assistant, inside'], { u, u0: 26, size: 66, weight: 600, color: C.grey, align: 'center', x: W / 2, y: 1060, step: 0.1 });
  words(ctx, ['ChatConnect.'], { u, u0: 27, size: 92, weight: 900, color: C.ink, align: 'center', x: W / 2, y: 1210 });
  const bk = E.outCubic(prog(u, 27.5, 28.5));
  ctx.fillStyle = C.red; ctx.fillRect(W / 2 - 280, 1338, 560 * bk, 12);
  ctx.restore();
}

// Light scene frame: kicker + headline + phone. cam keys per scene.
function lightScene(ctx, u, u0, kick, lines, img, cam, extra) {
  fill(ctx, C.paper);
  kicker(ctx, kick, u, u0 - 0.6);
  words(ctx, lines, { u, u0: u0 - 0.3, size: 100 });
  const c = springKeys(u, cam, SPRING.gentle);
  const map = phone(ctx, img, { top: 690, w: 800, h: 1600, sy: c[0], zoom: c[1], fx: c[2] ?? 0.5 });
  if (extra) extra(map);
  return map;
}

// S6 (32-40): ask once.
function sAsk(ctx, u, IMG) {
  const shots = ['chat_01', 'chat_02', 'chat_03', 'chat_04'];
  const i = Math.min(3, Math.max(0, Math.floor((u - 33) / 1.6)));
  fill(ctx, C.paper);
  kicker(ctx, 'HOW IT WORKS  1/3', u, 32);
  words(ctx, ['Ask once.', '*One *message.'], { u, u0: 32.3, size: 100 });
  const k = springU(u, 31.6, SPRING.gentle);
  const c = springKeys(u, [[32, [1350, 1.2]], [37.5, [300, 1.0]]], SPRING.gentle);
  phone(ctx, IMG[shots[i]], { top: lerp(H + 100, 690, k), w: 800, h: 1600, sy: c[0], zoom: c[1], fx: 0.42 });
}

// S7 (40-48): it reads everything.
function sScan(ctx, u, IMG) {
  const shots = ['chat_05', 'chat_06', 'chat_07', 'chat_08', 'chat_09', 'chat_10', 'chat_11', 'chat_12', 'chat_13', 'chat_14'];
  const i = Math.min(9, Math.max(0, Math.floor((u - 40) / 0.65)));
  fill(ctx, C.paper);
  kicker(ctx, 'HOW IT WORKS  2/3', u, 39.6);
  const n = 387 * E.inOutCubic(prog(u, 40.5, 46));
  words(ctx, ['It reads every', 'email for you.'], { u, u0: 39.8, size: 100 });
  const c = springKeys(u, [[39, [300, 1.0]], [40, [1150, 1.15]]], SPRING.gentle);
  phone(ctx, IMG[shots[i]], { top: 690, w: 800, h: 1600, sy: c[0], zoom: c[1], fx: 0.5 });
  // big counter badge on the phone
  const bk = springU(u, 40.3, SPRING.bouncy);
  if (bk > 0) {
    ctx.save(); ctx.translate(W / 2, 1420); ctx.scale(bk, bk);
    ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 20;
    rrect(ctx, -330, -150, 660, 260, 60); ctx.fillStyle = C.ink; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.font = font(170, 900, F); ctx.textAlign = 'center'; ctx.letterSpacing = '-5px';
    ctx.fillStyle = u >= 46 ? '#4ADE80' : C.white; ctx.fillText(num(n), 0, 30); ctx.letterSpacing = '0px';
    ctx.font = font(40, 700, F); ctx.fillStyle = C.dim; ctx.fillText('emails scanned', 0, 85);
    ctx.restore();
  }
}

// S8 (48-56): the relief: 387 down to 8.
const GRIDR = [50, 950, 1070, 900];
function sRelief(ctx, u, IMG) {
  fill(ctx, C.paper);
  kicker(ctx, 'HOW IT WORKS  3/3', u, 47.6);
  const n = lerp(387, 8, E.inOutCubic(prog(u, 50, 53)));
  const k = springU(u, 48, SPRING.snappy);
  ctx.globalAlpha = clamp(k * 1.4);
  ctx.font = font(230, 900, F); ctx.letterSpacing = '-8px'; ctx.textAlign = 'left';
  ctx.fillStyle = u >= 53 ? C.red : C.ink; ctx.fillText(num(n), X0, 520 + (1 - k) * 80);
  ctx.letterSpacing = '0px'; ctx.globalAlpha = 1;
  words(ctx, ['emails need you.'], { u, u0: 52.6, size: 78, weight: 800, color: C.ink, y: 545 });
  words(ctx, ['The rest are sorted.'], { u, u0: 53.4, size: 56, weight: 600, color: C.grey, y: 640 });
  const c = springKeys(u, [[47.5, [0, 1.0]], [49, [320, 1.0]]], SPRING.gentle);
  const pk = springU(u, 47.6, SPRING.gentle);
  const map = phone(ctx, IMG.relief, { top: lerp(H, 800, pk), w: 800, h: 1600, sy: c[0], zoom: c[1] });
  lift(ctx, IMG.relief, GRIDR, map(GRIDR), box(GRIDR, 960, 900), springU(u, 51, SPRING.bouncy) * 0.999);
}

// S9-S13 (56-96): what you get. Each: whip in, then the key region lifts out of the real screen.
const BEN = [
  { u: 56, img: 'inbox', lines: ['Your inbox,', '*sorted *by *priority.'], region: [30, 640, 1110, 560], sy: 380, lw: 980 },
  { u: 64, img: 'plan', lines: ['26 tasks became', '*8 *that *are *yours.'], region: [48, 848, 1074, 688], sy: 450, lw: 960 },
  { u: 72, img: 'replies', lines: ['6 replies drafted.', '*You *review. *You *send.'], region: [48, 1130, 1074, 900], sy: 500, lw: 960 },
  { u: 80, img: 'meetings', lines: ['12 invitations.', '*Must-attend *first.'], region: [30, 700, 1110, 1000], sy: 420, lw: 940 },
  { u: 88, img: 'assistant', lines: ['Ask anything about', '*your *catch-up.'], region: [48, 690, 1074, 470], sy: 420, lw: 980 },
];
function sBenefit(ctx, u, IMG, b) {
  fill(ctx, C.paper);
  kicker(ctx, 'WHAT YOU GET', u, b.u - 0.8);
  words(ctx, b.lines, { u, u0: b.u - 0.1, size: 96 });
  const c = springKeys(u, [[b.u - 1, [b.sy - 200]], [b.u + 0.5, [b.sy]]], SPRING.gentle);
  const map = phone(ctx, IMG[b.img], { top: 690, w: 800, h: 1600, sy: c[0], zoom: 1 });
  const k = springU(u, b.u + 2, SPRING.bouncy);
  lift(ctx, IMG[b.img], b.region, map(b.region), box(b.region, b.lw, 760), k);
}

// S14 (96-104): time back.
const CHART = [48, 2766, 1074, 935];
function sTime(ctx, u, IMG) {
  fill(ctx, C.paper);
  kicker(ctx, 'TIME BACK', u, 95.2);
  const n = lerp(270, 15, E.inOutCubic(prog(u, 98, 100)));
  const k = springU(u, 95.8, SPRING.snappy);
  ctx.globalAlpha = clamp(k * 1.4);
  ctx.font = font(230, 900, F); ctx.letterSpacing = '-8px'; ctx.textAlign = 'left';
  ctx.fillStyle = u >= 100 ? C.green : C.red; ctx.fillText(num(n), X0, 520);
  const nw = ctx.measureText(num(n)).width; ctx.letterSpacing = '0px';
  ctx.font = font(80, 800, F); ctx.fillStyle = C.ink; ctx.fillText('min', X0 + nw + 26, 520);
  ctx.globalAlpha = 1;
  words(ctx, ['to catch up after leave.'], { u, u0: 96.4, size: 60, weight: 700, color: C.ink, y: 545 });
  words(ctx, ['Illustrative estimate from the demo.'], { u, u0: 100.5, size: 38, weight: 600, color: C.grey, y: 630 });
  const map = phone(ctx, IMG.time, { top: 760, w: 800, h: 1600, sy: 2560, zoom: 1 });
  lift(ctx, IMG.time, CHART, map(CHART), box(CHART, 920, 780), springU(u, 96.6, SPRING.bouncy));
}

// S15 (104-112): trust.
function sTrust(ctx, u, IMG) {
  fill(ctx, C.ink);
  words(ctx, ['You stay', '*in *control.'], { u, u0: 103.8, size: 124, color: C.white });
  const rows = ['Nothing is sent automatically.', 'Nothing is approved for you.', 'No email is ever deleted.'];
  rows.forEach((r, i) => {
    const u0 = 106 + i * 2, k = springU(u, u0, SPRING.snappy);
    if (k <= 0) return;
    const y = 760 + i * 150;
    check(ctx, X0 + 38, y - 18, 38, C.green, prog(u, u0, u0 + 0.8));
    ctx.globalAlpha = clamp(k * 1.4); ctx.font = font(54, 700, F); ctx.fillStyle = C.white; ctx.textAlign = 'left';
    ctx.fillText(r, X0 + 110 - (1 - k) * 60, y); ctx.globalAlpha = 1;
  });
  const pk = springU(u, 104.5, SPRING.gentle);
  phone(ctx, IMG.approvals, { top: lerp(H + 60, 1250, pk), w: 800, h: 1600, sy: 520, zoom: 1, rot: lerp(0.06, 0, pk) });
}

// S16 (112-120): end card.
function sEnd(ctx, u, IMG) {
  fill(ctx, C.ink);
  const k = springU(u, 112, SPRING.bouncy);
  logo(ctx, IMG, W / 2, 620, 240, k, 0.2 * wobble((u - 112) * 0.5, 1.6, 4));
  words(ctx, ['BACK FROM LEAVE'], { u, u0: 112.4, size: 104, weight: 900, color: C.white, align: 'center', x: W / 2, y: 790, step: 0.12 });
  words(ctx, ['Catch up in minutes,', 'not days.'], { u, u0: 113.4, size: 60, weight: 600, color: C.dim, align: 'center', x: W / 2, y: 940, step: 0.1 });
  const bk = E.outCubic(prog(u, 114.5, 115.5));
  ctx.fillStyle = C.red; ctx.fillRect(W / 2 - 200, 1135, 400 * bk, 10);
  words(ctx, ['Make it smarter.', '*#OplusAI'], { u, u0: 115, size: 72, weight: 800, color: C.white, align: 'center', x: W / 2, y: 1180, step: 0.15 });
  const fk = E.outCubic(prog(u, 116, 117));
  ctx.globalAlpha = fk; ctx.font = font(34, 600, F); ctx.fillStyle = C.grey; ctx.textAlign = 'center';
  ctx.fillText('Concept demonstration · fictional data', W / 2, 1460); ctx.globalAlpha = 1;
}

// ---------------------------------------------------------------- timeline
const SC = [
  [0, sHook], [4, sNotifs], [12, sWeight], [20, sQuestion], [24, sIdea], [32, sAsk], [40, sScan], [48, sRelief],
  ...BEN.map((b) => [b.u, (ctx, u, IMG) => sBenefit(ctx, u, IMG, b)]),
  [96, sTime], [104, sTrust], [112, sEnd],
];
const WHIP = new Set([64, 72, 80, 88, 96]); // whip pan with both shots on screen
const WIN = [0.45, 0.3];

M.film({
  fonts: [font(100, 900, F), font(100, 800, F), font(60, 600, F), font(40, 700, F)],
  images: {
    intro: 'assets/shots/intro.png', relief: 'assets/shots/relief.png',
    ...Object.fromEntries(Array.from({ length: 14 }, (_, i) => { const n = `chat_${String(i + 1).padStart(2, '0')}`; return [n, `assets/shots/${n}.png`]; })),
    inbox: 'assets/shots/v_inbox.png', plan: 'assets/shots/v_plan.png', replies: 'assets/shots/v_replies_full.png',
    meetings: 'assets/shots/v_meetings_full.png', assistant: 'assets/shots/v_assistant.png', time: 'assets/shots/v_time_full.png',
    approvals: 'assets/shots/v_approvals_full.png',
  },
  hits: HITS,
  draw(ctx, u, t, IMG) {
    let i = SC.length - 1;
    while (i > 0 && u < SC[i][0]) i--;
    // whip into the next scene, if one is coming
    const nx = SC[i + 1];
    if (nx && WHIP.has(nx[0]) && u >= nx[0] - WIN[0]) i++;
    const [s0, fn] = SC[i];
    if (WHIP.has(s0) && u < s0 + WIN[1] && u >= s0 - WIN[0]) {
      const p = E.inOutCubic(prog(u, s0 - WIN[0], s0 + WIN[1]));
      ctx.save(); ctx.translate(-p * W, 0); SC[i - 1][1](ctx, u, IMG); ctx.restore();
      ctx.save(); ctx.translate((1 - p) * W, 0); fn(ctx, u, IMG); ctx.restore();
      return;
    }
    fn(ctx, u, IMG);
  },
});
