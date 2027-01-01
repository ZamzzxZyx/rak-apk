# 🖼️ Fake FF Squad 4

> ✨ Buat gambar lobby squad Free Fire dengan empat nickname.

| Info | Detail |
|---|---|
| 👩‍💻 Creator | Azamzzx Gist |
| 🌐 Base | https://api.nexadev.my.id |
| 📢 Sumber | https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G |

---

## 💫 Daftar Action

| Action | Input | Hasil |
|---|---|---|
| `fakeff4` | 4 nickname | output, bytes, format |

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
node fakeff4.js Satu Dua Tiga Empat
node fakeff4.js Satu Dua Tiga Empat --output hasil.png
node fakeff4.js --help
```

---

## 💫 Cara Pakai di Kode

```js
const { actions } = require('./fakeff4');

(async () => {
  const result = await actions.fakeff4.run(['Satu', 'Dua', 'Tiga', 'Empat']);
  if (!result.ok) return console.log(result.data.message);
  console.log(result.data);
})();
```

---

## 💫 Input Nickname

Nickname yang mengandung spasi ditulis dalam tanda kutip:

```bash
node fakeff4.js "nexa dev" Dua Tiga Empat
```

---

## ✅ Contoh Output Sukses

```json
{
  "ok": true,
  "status": 200,
  "creator": "Azamzzx",
  "source": "https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G",
  "data": { "nicknames": ["Satu", "Dua", "Tiga", "Empat"], "output": "fakeff4.png", "bytes": 134169, "format": "image/png" }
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
  "data": { "message": "Isi empat nickname" }
}
```
