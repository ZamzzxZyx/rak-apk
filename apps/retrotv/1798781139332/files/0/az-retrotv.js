/**
ᘎ 𝗡𝗮𝗺𝗲 : Retro TV Quote
ᘎ 𝗖𝗿𝗲𝗮𝘁𝗼𝗿 : Azamzzx
ᘎ 𝗕𝗮𝘀𝗲 : https://cdn.jsdelivr(.)net
ᘎ 𝗦𝘂𝗺𝗯𝗲𝗿 : https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G
✎ 𝗡𝗼𝘁𝗲 : Eror? fix sendiri ya
**/

const path = require('node:path');
const fs = require('node:fs');
const axios = require('axios');
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');


const FONT_URL = 'https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/jersey20/Jersey20-Regular.ttf';
const FONT_FAMILY = 'Jersey20';
const FONT_CACHE_DIR = path.join(__dirname, '.font-cache');
const FONT_CACHE_PATH = path.join(FONT_CACHE_DIR, 'Jersey20-Regular.ttf');
// Fallback ke nama cache lama bila ada
const FONT_ALT_CACHE_PATH = path.join(FONT_CACHE_DIR, 'Jersey20.ttf');

const WIDTH = 736;
const HEIGHT = 981;

const DEFAULT_LINES = ['Work hard', 'but make', 'sure you', 'enjoy life', 'too'];

async function loadFontFromJsDelivr() {
  if (fs.existsSync(FONT_CACHE_PATH)) {
    GlobalFonts.registerFromPath(FONT_CACHE_PATH, FONT_FAMILY);
    return;
  }
  if (fs.existsSync(FONT_ALT_CACHE_PATH)) {
    GlobalFonts.registerFromPath(FONT_ALT_CACHE_PATH, FONT_FAMILY);
    return;
  }
  fs.mkdirSync(FONT_CACHE_DIR, { recursive: true });
  const res = await axios.get(FONT_URL, {
    responseType: 'arraybuffer',
    headers: { 'User-Agent': 'Mozilla/5.0' },
  });
  const buf = Buffer.from(res.data);
  fs.writeFileSync(FONT_CACHE_PATH, buf);
  GlobalFonts.register(buf, FONT_FAMILY);
}

// Deterministic PRNG agar hasil noise konsisten antar render
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Signed distance rounded rectangle berpusat di (0,0)
function sdRoundedBox(px, py, bx, by, r) {
  const qx = Math.abs(px) - bx + r;
  const qy = Math.abs(py) - by + r;
  const ox = Math.max(qx, 0);
  const oy = Math.max(qy, 0);
  return Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0) - r;
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function buildFlatScreen(lines) {
  const flat = createCanvas(WIDTH, HEIGHT);
  const ctx = flat.getContext('2d');

  // Geometri area layar datar sebelum barrel warp
  const cx = 367;
  const cy = 445;

  // 1) Base CRT phosphor background gradient (icy pale cyan-blue-grey)
  ctx.fillStyle = '#6c8c9b';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const bgGrad = ctx.createRadialGradient(cx, cy - 10, 40, cx, cy, 430);
  bgGrad.addColorStop(0.0, 'rgb(166, 200, 214)');
  bgGrad.addColorStop(0.45, 'rgb(154, 188, 202)');
  bgGrad.addColorStop(0.75, 'rgb(134, 168, 183)');
  bgGrad.addColorStop(1.0, 'rgb(100, 132, 147)');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Subtle vertical luminance wave like real CRT refresh photograph
  const vGrad = ctx.createLinearGradient(0, 120, 0, 770);
  vGrad.addColorStop(0.0, 'rgba(0, 18, 24, 0.08)');
  vGrad.addColorStop(0.18, 'rgba(220, 245, 255, 0.04)');
  vGrad.addColorStop(0.55, 'rgba(220, 245, 255, 0.06)');
  vGrad.addColorStop(0.86, 'rgba(0, 20, 26, 0.06)');
  vGrad.addColorStop(1.0, 'rgba(0, 18, 24, 0.14)');
  ctx.fillStyle = vGrad;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // 2) Text (Jersey 20, proportional pixel font) dengan auto-fit agar besar maksimal tapi tetap pas
  const count = lines.length;
  const isDefault5 = count === 5;
  const scaleX = 0.816;
  const MAX_TEXT_WIDTH = 545;
  const MAX_TEXT_HEIGHT = 565;
  const MAX_FONT_SIZE = 185;
  const MIN_FONT_SIZE = 24;

  // Hitung batas ukuran dari tinggi dulu
  let fontSize = Math.min(MAX_FONT_SIZE, Math.floor(MAX_TEXT_HEIGHT / Math.max(count * 0.74, 1)));

  // Scale naik/turun berdasarkan baris terlebar agar selalu pas memenuhi layar
  ctx.save();
  ctx.font = `${fontSize}px "${FONT_FAMILY}"`;
  let widest = 0;
  for (const line of lines) {
    const w = ctx.measureText(line).width * scaleX;
    if (w > widest) widest = w;
  }
  if (widest > 0) {
    const fitByWidth = Math.floor(fontSize * (MAX_TEXT_WIDTH / widest));
    fontSize = clamp(Math.min(fontSize, fitByWidth), MIN_FONT_SIZE, MAX_FONT_SIZE);
  }

  const lineStep = fontSize * 0.74;
  const isRefExact = isDefault5 && fontSize === 152;
  const totalSpan = (count - 1) * lineStep;
  const firstBaseline = isRefExact ? 272 : cy - totalSpan / 2 + fontSize * 0.25;

  ctx.font = `${fontSize}px "${FONT_FAMILY}"`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = 'rgb(28, 50, 56)';
  ctx.shadowColor = 'rgba(20, 44, 50, 0.35)';
  ctx.shadowBlur = 2.2;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;

  for (let i = 0; i < count; i++) {
    const by = firstBaseline + i * lineStep;
    ctx.save();
    ctx.translate(cx, by);
    ctx.scale(scaleX, 1);
    ctx.fillText(lines[i], 0, 0);
    ctx.restore();
  }
  ctx.restore();

  // 3) Pixel crosshatch / CRT mesh overlay (period tepat 5x5px seperti ref)
  // Bright dot di tengah sel, garis grid gelap di batas antar sel
  const imgData = ctx.getImageData(0, 0, WIDTH, HEIGHT);
  const d = imgData.data;
  const rand = mulberry32(20261231);

  for (let y = 0; y < HEIGHT; y++) {
    const my = y % 5; // 0..4
    const isRowGap = my === 0;
    const isRowSoft = my === 1 || my === 4;

    // Analog refresh luminance banding
    const scanBand = Math.sin((y / HEIGHT) * Math.PI * 16) * 2.5 + Math.sin((y / HEIGHT) * Math.PI * 43) * 1.2;

    for (let x = 0; x < WIDTH; x++) {
      const mx = x % 5; // 0..4
      const isColGap = mx === 0;
      const isColSoft = mx === 1 || mx === 4;

      const idx = (y * WIDTH + x) * 4;
      let r = d[idx];
      let g = d[idx + 1];
      let b = d[idx + 2];

      const lum = 0.299 * r + 0.587 * g + 0.114 * b;

      // Crosshatch multiplier: kuat di area terang, tetap jelas terlihat di teks gelap
      let mul = 1.0;
      let lift = 0;
      if (isRowGap && isColGap) {
        mul = lum > 70 ? 0.68 : 0.78;
      } else if (isRowGap || isColGap) {
        mul = lum > 70 ? 0.78 : 0.87;
      } else if (isRowSoft && isColSoft) {
        mul = 0.96;
      } else if (!isRowSoft && !isColSoft) {
        // Pusat sel phosphor (2..3, 2..3) sedikit lebih terang
        mul = lum > 70 ? 1.12 : 1.28;
        lift = lum > 70 ? 0 : 9;
      } else {
        mul = 1.03;
      }

      // Analog phosphor grain (lebih terasa seperti foto CRT asli)
      const g1 = (rand() - 0.5) * 16.0;
      const g2 = (rand() - 0.5) * 5.0; // slight channel jitter
      const noise = g1 + scanBand;

      d[idx] = clamp(r * mul + lift + noise + g2, 0, 255);
      d[idx + 1] = clamp(g * mul + lift + noise, 0, 255);
      d[idx + 2] = clamp(b * mul + lift + noise - g2 * 0.5, 0, 255);
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return imgData;
}

function renderCRT(lines) {
  const flatData = buildFlatScreen(lines);
  const src = flatData.data;

  const outCanvas = createCanvas(WIDTH, HEIGHT);
  const octx = outCanvas.getContext('2d');
  const outImg = octx.createImageData(WIDTH, HEIGHT);
  const dst = outImg.data;

  // Pusat dan ukuran layar CRT pada output 736x981
  const cx = 367;
  const cy = 445;
  const halfW = 319; // xL=48, xR=686
  const halfH = 327; // yT=118, yB=772
  const cornerR = 34;

  // Deterministic noise untuk film grain pada glow & background gelap
  const bgRand = mulberry32(99887766);

  // Kekuatan barrel warp CRT (membuat sisi atas/bawah/kiri/kanan melengkung cembung)
  const kWarp = 0.088;
  const kEdge = 0.032;

  // Bilinear sample helper
  function sampleFlat(sx, sy) {
    const x = clamp(sx, 0, WIDTH - 1.001);
    const y = clamp(sy, 0, HEIGHT - 1.001);
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const fx = x - x0;
    const fy = y - y0;

    const i00 = (y0 * WIDTH + x0) * 4;
    const i10 = i00 + 4;
    const i01 = i00 + WIDTH * 4;
    const i11 = i01 + 4;

    const w00 = (1 - fx) * (1 - fy);
    const w10 = fx * (1 - fy);
    const w01 = (1 - fx) * fy;
    const w11 = fx * fy;

    return [
      src[i00] * w00 + src[i10] * w10 + src[i01] * w01 + src[i11] * w11,
      src[i00 + 1] * w00 + src[i10 + 1] * w10 + src[i01 + 1] * w01 + src[i11 + 1] * w11,
      src[i00 + 2] * w00 + src[i10 + 2] * w10 + src[i01 + 2] * w01 + src[i11 + 2] * w11,
    ];
  }

  for (let y = 0; y < HEIGHT; y++) {
    const dy = y - cy;
    const v = dy / halfH; // ~ -1..1 di dalam layar

    for (let x = 0; x < WIDTH; x++) {
      const dx = x - cx;
      const u = dx / halfW; // ~ -1..1 di dalam layar
      const idx = (y * WIDTH + x) * 4;

      // Inverse barrel warp untuk koordinat bentuk layar & sampling tekstur
      const u2 = u * u;
      const v2 = v * v;
      const r2 = u2 + v2;

      const wx = 1 + kWarp * v2 + kEdge * u2;
      const wy = 1 + kWarp * u2 + kEdge * v2;

      const px = dx * wx;
      const py = dy * wy;

      // Jarak bertanda dari tepi rounded-rect layar (negatif = dalam layar)
      const sd = sdRoundedBox(px, py, halfW, halfH, cornerR);

      if (sd <= 0) {
        // DI DALAM LAYAR CRT
        // Sedikit barrel curvature pada tekstur + teks agar mengikuti kaca cembung
        const tScale = 1 + 0.042 * r2;
        const sx = cx + dx * tScale * 0.985;
        const sy = cy + dy * tScale * 0.985;

        let [r, g, b] = sampleFlat(sx, sy);

        // Dark inner glass vignette & bevel rim (~0..44px dari tepi)
        const rim = smoothstep(-48, 0, sd); // 0 di dalam, 1 tepat di tepi
        const innerShade = 1.0 - rim * 0.30;

        // Edge drop paling luar (glass curvature shadow ~0..8px)
        const bezelDrop = smoothstep(-8, 0, sd);
        const dropMul = 1.0 - bezelDrop * 0.42;

        // Corner ambient darkening
        const cornerDark = clamp((r2 - 0.85) * 0.14, 0, 0.22);
        const totalMul = innerShade * dropMul * (1 - cornerDark);

        r *= totalMul;
        g *= totalMul;
        b *= totalMul;

        // Sedikit tint cyan dingin pada pinggir kaca
        g += bezelDrop * 3;
        b += bezelDrop * 5;

        dst[idx] = clamp(r, 0, 255);
        dst[idx + 1] = clamp(g, 0, 255);
        dst[idx + 2] = clamp(b, 0, 255);
        dst[idx + 3] = 255;
      } else {
        // DI LUAR LAYAR: teal CRT halo lebih lebar & terang + film grain analog
        const glowUltra = Math.exp(-sd / 48.0);
        const glowWide = Math.exp(-sd / 18.0);
        const glowTight = Math.exp(-sd / 7.0);

        // Soft rim peak seperti tepi kaca/bezel CRT pada foto referensi (sd ~ 5..9px)
        const rimPeak = Math.exp(-Math.pow((sd - 7.0) / 5.5, 2));

        // Base ambient hitam-olive sangat gelap
        let baseR = 4 + glowUltra * 7 + glowWide * 14 + glowTight * 14 + rimPeak * 18;
        let baseG = 6 + glowUltra * 11 + glowWide * 28 + glowTight * 24 + rimPeak * 28;
        let baseB = 3 + glowUltra * 12 + glowWide * 32 + glowTight * 28 + rimPeak * 32;

        // Groove gelap tipis tepat di tepi layar (sd = 0..3) sebelum halo naik
        const groove = 1.0 - 0.30 * Math.exp(-Math.pow((sd - 1.5) / 2.0, 2));
        baseR *= groove;
        baseG *= groove;
        baseB *= groove;

        // Anti-aliasing halus 0..2px tepat di tepi layar
        const aa = 1.0 - smoothstep(0, 2.0, sd);
        baseR += aa * 28;
        baseG += aa * 52;
        baseB += aa * 58;

        // Film grain pada area glow & background (lebih kuat di area cahaya glow)
        const glowAmt = clamp(glowWide + glowUltra * 0.6, 0, 1);
        const grainAmp = 3.2 + glowAmt * 6.5;
        const gn = (bgRand() - 0.5) * grainAmp;

        dst[idx] = clamp(baseR + gn, 0, 255);
        dst[idx + 1] = clamp(baseG + gn * 1.05, 0, 255);
        dst[idx + 2] = clamp(baseB + gn * 1.05, 0, 255);
        dst[idx + 3] = 255;
      }
    }
  }

  octx.putImageData(outImg, 0, 0);
  return outCanvas;
}

const creator = 'Azamzzx';
const source = 'https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G';

const actions = {
  retrotv: {
    run: async (text, output = 'retrotv.png') => {
      try {
        const parsed = String(text || '').split(/\\n|\n|\|/).map((v) => v.trim()).filter(Boolean);
        const lines = parsed.length ? parsed : DEFAULT_LINES;
        await loadFontFromJsDelivr();
        const canvas = renderCRT(lines);
        fs.mkdirSync(path.dirname(path.resolve(output)), { recursive: true });
        fs.writeFileSync(output, canvas.toBuffer('image/png'));
        return { ok: true, status: 200, creator, source, data: { output, lines: lines.length, width: canvas.width, height: canvas.height } };
      } catch (e) {
        return { ok: false, status: 500, creator, source, data: { message: e.message } };
      }
    }
  }
};

module.exports = { actions, creator, source };

if (require.main === module) {
  actions.retrotv.run(process.argv[2], process.argv[3]).then((res) => {
    console.log(JSON.stringify(res, null, 2));
    if (!res.ok) process.exitCode = 1;
  });
}
