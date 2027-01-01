/**
ᘎ 𝗡𝗮𝗺𝗲 : Retro Cam Quote
ᘎ 𝗖𝗿𝗲𝗮𝘁𝗼𝗿 : Azamzzx
ᘎ 𝗕𝗮𝘀𝗲 : https://cdn.jsdelivr(.)net
ᘎ 𝗦𝘂𝗺𝗯𝗲𝗿 : https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G
✎ 𝗡𝗼𝘁𝗲 : Eror? fix sendiri ya
**/

const path = require('node:path');
const fs = require('node:fs');
const axios = require('axios');
const { createCanvas, loadImage, GlobalFonts } = require('@napi-rs/canvas');


const FONT_URL = 'https://cdn.jsdelivr.net/gh/Napoleon-Fibonacci/my-assets@main/font/consola.ttf';
const TEMPLATE_URL = 'https://cdn.jsdelivr.net/gh/Ditzzx-vibecoder/Assets@main/Image/mentahan.png';
const FONT_FAMILY = 'CamConsolas';

const FONT_CACHE_PATH = path.join(__dirname, '.font-cache', 'consola.ttf');
const TEMPLATE_CACHE_PATH = path.join(__dirname, '.asset-cache', 'cam-mentahan.png');

const DEFAULT_LINES = [
  "DON'T DOWNGRADE",
  'YOUR DREAMS',
  'TO MATCH YOUR',
  'REALITY.',
  'UPGRADE YOUR',
  'FAITH TO MATCH',
  'YOUR VISION.',
];

// Area aman teks di dalam layar LCD mentahan.png (x: 32..685, y: 290..880)
const LCD_TEXT_BOX = {
  centerX: 358,
  centerY: 585,
  maxWidth: 575,
  maxHeight: 470,
  lineHeightRatio: 1.18,
  maxFontSize: 128,
  minFontSize: 28,
};

async function ensureAsset(url, destPath, label) {
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 0) {
    return destPath;
  }
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  const res = await axios.get(url, {
    responseType: 'arraybuffer',
    headers: { 'User-Agent': 'Mozilla/5.0' },
  });
  const buf = Buffer.from(res.data);
  if (!buf.length) {
    throw new Error(`Asset ${label} kosong dari ${url}`);
  }
  fs.writeFileSync(destPath, buf);
  return destPath;
}

async function ensureAssets() {
  const [fontPath, templatePath] = await Promise.all([
    ensureAsset(FONT_URL, FONT_CACHE_PATH, 'font'),
    ensureAsset(TEMPLATE_URL, TEMPLATE_CACHE_PATH, 'template'),
  ]);
  if (!GlobalFonts.has(FONT_FAMILY)) {
    GlobalFonts.registerFromPath(fontPath, FONT_FAMILY);
  }
  return templatePath;
}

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

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

async function renderCam(lines, templatePath) {
  const baseImg = await loadImage(templatePath);
  const W = baseImg.width;
  const H = baseImg.height;

  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');
  ctx.drawImage(baseImg, 0, 0);

  const upperLines = lines.map((l) => l.toUpperCase());
  const count = upperLines.length;
  const { maxWidth, maxHeight, lineHeightRatio, maxFontSize, minFontSize, centerX, centerY } = LCD_TEXT_BOX;

  // Auto-fit logic seperti tvqc.mjs: besar maksimal tapi tetap pas di dalam layar LCD
  let fontSize = Math.min(maxFontSize, Math.floor(maxHeight / Math.max(count * lineHeightRatio, 1)));

  ctx.save();
  ctx.font = `${fontSize}px "${FONT_FAMILY}"`;
  let widest = 0;
  for (const line of upperLines) {
    const w = ctx.measureText(line).width;
    if (w > widest) widest = w;
  }
  if (widest > 0) {
    const fitByWidth = Math.floor(fontSize * (maxWidth / widest));
    fontSize = clamp(Math.min(fontSize, fitByWidth), minFontSize, maxFontSize);
  }

  // Ukur ulang lebar final untuk left-align yang simetris di tengah layar
  ctx.font = `${fontSize}px "${FONT_FAMILY}"`;
  let finalWidest = 0;
  for (const line of upperLines) {
    const w = ctx.measureText(line).width;
    if (w > finalWidest) finalWidest = w;
  }
  ctx.restore();

  const lineStep = fontSize * lineHeightRatio;
  const blockH = (count - 1) * lineStep + fontSize * 0.72;
  const startX = Math.round(centerX - finalWidest / 2);
  const startY = Math.round(centerY - blockH / 2 + fontSize * 0.72);

  // Layer teks terpisah untuk efek glow LCD + grain/scanline halus
  const txtCanvas = createCanvas(W, H);
  const tctx = txtCanvas.getContext('2d');
  tctx.font = `${fontSize}px "${FONT_FAMILY}"`;
  tctx.textAlign = 'left';
  tctx.textBaseline = 'alphabetic';

  // Pass 1: soft red-orange LCD phosphor bloom
  tctx.save();
  tctx.fillStyle = 'rgb(168, 52, 36)';
  tctx.shadowColor = 'rgba(205, 58, 34, 0.58)';
  tctx.shadowBlur = Math.max(3, fontSize * 0.085);
  for (let i = 0; i < count; i++) {
    tctx.fillText(upperLines[i], startX, startY + i * lineStep);
  }
  tctx.restore();

  // Pass 2: core terang tipis biar terasa menyala di layar
  tctx.save();
  tctx.globalAlpha = 0.28;
  tctx.fillStyle = '#e07a60';
  for (let i = 0; i < count; i++) {
    tctx.fillText(upperLines[i], startX, startY + i * lineStep);
  }
  tctx.restore();

  // Subtle camera grain & horizontal LCD scanline modulation pada teks
  const imgData = tctx.getImageData(0, 0, W, H);
  const d = imgData.data;
  const rand = mulberry32(20261231);
  for (let y = 290; y < 880; y++) {
    const scanMul = y % 2 === 0 ? 0.94 : 1.03;
    for (let x = 32; x < 685; x++) {
      const i = (y * W + x) * 4;
      if (d[i + 3] === 0) continue;
      const n = (rand() - 0.5) * 10;
      d[i] = clamp(d[i] * scanMul + n, 0, 255);
      d[i + 1] = clamp(d[i + 1] * scanMul + n * 0.6, 0, 255);
      d[i + 2] = clamp(d[i + 2] * scanMul + n * 0.5, 0, 255);
    }
  }
  tctx.putImageData(imgData, 0, 0);

  ctx.drawImage(txtCanvas, 0, 0);
  return canvas;
}

const creator = 'Azamzzx';
const source = 'https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G';

const actions = {
  retrocam: {
    run: async (text, output = 'retrocam.png') => {
      try {
        const parsed = String(text || '').split(/\\n|\n|\|/).map((v) => v.trim()).filter(Boolean);
        const lines = parsed.length ? parsed : DEFAULT_LINES;
        const templatePath = await ensureAssets();
        const canvas = await renderCam(lines, templatePath);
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
  actions.retrocam.run(process.argv[2], process.argv[3]).then((res) => {
    console.log(JSON.stringify(res, null, 2));
    if (!res.ok) process.exitCode = 1;
  });
}
