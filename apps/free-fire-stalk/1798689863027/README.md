# Free Fire Stalk

Skrip Node.js untuk cek profil akun Free Fire lewat UID.

- **Creator:** Azamzzx
- **Base:** https://api.nexadev.my(.)id
- **Sumber:** https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G

## Fitur

- Nickname, level, exp, region, likes, dan prime
- Rank BR dan CS
- Booyah Pass dan credit score
- Clan, pet, dan signature
- Tanggal akun dibuat, login terakhir, dan avatar

## Instalasi

```bash
npm i axios
```

## Pemakaian di Terminal

```bash
node ffstalk.js 7606762852
```

## Pemakaian di Bot

```js
const { ffStalk } = require('./ffstalk');

const res = await ffStalk('7606762852');

if (res.ok) console.log(res.data.nickname, res.data.level);
else console.log(res.message);
```

## Catatan

Eror? fix sendiri ya
