# 🖼️ Fake FF Squad 5

> ✨ Buat gambar lobby squad Free Fire dengan lima nickname.

| Info | Detail |
|---|---|
| 👩‍💻 Creator | Azamzzx Gist |
| 🌐 Base | https://api.nexadev.my.id |
| 📢 Sumber | https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G |

---

## 💫 Daftar Action

| Action | Input | Hasil |
|---|---|---|
| `fakeff5` | 5 nickname | output, bytes, format |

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
node fakeff5.js A B C D E
node fakeff5.js A B C D E --output hasil.png
node fakeff5.js --help
```

---

## 💫 Cara Pakai di Kode

```js
const { actions } = require('./fakeff5');

(async () => {
  const result = await actions.fakeff5.run(['A', 'B', 'C', 'D', 'E']);
  if (!result.ok) return console.log(result.data.message);
  console.log(result.data);
})();
```

---

## 💫 Input Nickname

Nickname yang mengandung spasi ditulis dalam tanda kutip:

```bash
node fakeff5.js "nexa dev" B C D E
```

---

## ✅ Contoh Output Sukses

```json
{
  "ok": true,
  "status": 200,
  "creator": "Azamzzx",
  "source": "https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G",
  "data": { "nicknames": ["A", "B", "C", "D", "E"], "output": "fakeff5.png", "bytes": 134169, "format": "image/png" }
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
  "data": { "message": "Isi lima nickname" }
}
```
