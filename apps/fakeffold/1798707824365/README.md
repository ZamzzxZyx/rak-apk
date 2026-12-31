# 🖼️ Fake FF Lobby Old

> ✨ Buat gambar lobby Free Fire versi lama dengan username sendiri.

| Info | Detail |
|---|---|
| 👩‍💻 Creator | Azamzzx Gist |
| 🌐 Base | https://api.nexadev.my.id |
| 📢 Sumber | https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G |

---

## 💫 Daftar Action

| Action | Input | Hasil |
|---|---|---|
| `fakeffold` | username | output, bytes, format |

---

## 💫 Install

Di Termux:

```bash
pkg update && pkg install nodejs -y
npm init -y
npm i axios
```

---

## 💫 Cara Pakai di Terminal

```bash
node fakeffold.js nexa
node fakeffold.js nexa --output hasil.png
node fakeffold.js --help
```

---

## 💫 Cara Pakai di Kode

```js
const { actions } = require('./fakeffold');

(async () => {
  const result = await actions.fakeffold.run('nexa');
  if (!result.ok) return console.log(result.data.message);
  console.log(result.data);
})();
```

---

## 💫 Input Username

Username yang mengandung spasi ditulis dalam tanda kutip:

```bash
node fakeffold.js "nexa dev"
```

---

## ✅ Contoh Output Sukses

```json
{
  "ok": true,
  "status": 200,
  "creator": "Azamzzx",
  "source": "https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G",
  "data": { "username": "nexa", "output": "fakeffold.png", "bytes": 134169, "format": "image/png" }
}
```

---

## ❌ Contoh Output Gagal

```json
{
  "ok": false,
  "status": 400,
  "creator": "Azamzzx",
  "source": "https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G",
  "data": { "message": "Isi username" }
}
```
