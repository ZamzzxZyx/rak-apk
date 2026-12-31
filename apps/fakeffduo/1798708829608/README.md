# 🖼️ Fake FF Duo

> ✨ Buat gambar lobby duo Free Fire dengan dua nickname.

| Info | Detail |
|---|---|
| 👩‍💻 Creator | Azamzzx Gist |
| 🌐 Base | https://api.nexadev.my.id |
| 📢 Sumber | https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G |

---

## 💫 Daftar Action

| Action | Input | Hasil |
|---|---|---|
| `fakeffduo` | nickname1, nickname2 | output, bytes, format |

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
node fakeffduo.js nexa nexaa
node fakeffduo.js nexa nexaa --output hasil.png
node fakeffduo.js --help
```

---

## 💫 Cara Pakai di Kode

```js
const { actions } = require('./fakeffduo');

(async () => {
  const result = await actions.fakeffduo.run('nexa', 'nexaa');
  if (!result.ok) return console.log(result.data.message);
  console.log(result.data);
})();
```

---

## 💫 Input Nickname

Nickname yang mengandung spasi ditulis dalam tanda kutip:

```bash
node fakeffduo.js "nexa dev" nexaa
```

---

## ✅ Contoh Output Sukses

```json
{
  "ok": true,
  "status": 200,
  "creator": "Azamzzx",
  "source": "https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G",
  "data": { "nickname1": "nexa", "nickname2": "nexaa", "output": "fakeffduo.png", "bytes": 134169, "format": "image/png" }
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
  "data": { "message": "Isi dua nickname" }
}
```
