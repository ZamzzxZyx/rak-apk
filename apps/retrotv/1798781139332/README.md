# 🖼️ Retro TV Quote

> ✨ Ubah teks jadi gambar quote bergaya retro (736x981).

| Info | Detail |
|---|---|
| 👩‍💻 Creator | Azamzzx Gist |
| 🌐 Base | https://cdn.jsdelivr.net |
| 📢 Sumber | https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G |

---

## 💫 Daftar Action

| Action | Input | Hasil |
|---|---|---|
| `retrotv` | teks (pisah baris dengan `\|`) | output, lines, width, height |

---

## 💫 Install

Di Termux:

```bash
pkg update && pkg install nodejs -y
npm init -y
npm i axios @napi-rs/canvas
```

---

## 💫 Cara Pakai di Terminal

```bash
node az-retrotv.js
node az-retrotv.js "Work hard|but make|sure you|enjoy life" hasil.png
```

---

## 💫 Cara Pakai di Kode

```js
const { actions } = require('./az-retrotv');

(async () => {
  const result = await actions.retrotv.run('Work hard|but make|sure you|enjoy life', 'hasil.png');
  console.log(result);
})();
```

---

## 💫 Input Teks

Gunakan tanda `|` untuk pindah baris. Tanpa teks, dipakai teks bawaan.

---

## ✅ Contoh Output Sukses

```json
{ "ok": true, "status": 200, "creator": "Azamzzx", "source": "https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G", "data": { "output": "hasil.png", "lines": 4, "width": 736, "height": 981 } }
```

---

## ❌ Contoh Output Gagal

```json
{ "ok": false, "status": 500, "creator": "Azamzzx", "source": "https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G", "data": { "message": "getaddrinfo ENOTFOUND cdn.jsdelivr.net" } }
```
