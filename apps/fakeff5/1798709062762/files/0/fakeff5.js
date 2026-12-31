/**
ᘎ 𝗡𝗮𝗺𝗲 : Fake FF Squad 5
ᘎ 𝗖𝗿𝗲𝗮𝘁𝗼𝗿 : Azamzzx
ᘎ 𝗕𝗮𝘀𝗲 : https://api.nexadev.my(.)id
ᘎ 𝗦𝘂𝗺𝗯𝗲𝗿 : https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G
✎ 𝗡𝗼𝘁𝗲 : Eror? fix sendiri ya
**/

const fs = require('fs');
const axios = require('axios');

const creator = 'Azamzzx';
const source = 'https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G';
const BASE = 'https://api.nexadev.my.id';

const ok = (data) => ({ ok: true, status: 200, creator, source, data });
const err = (message, status = 500) => ({ ok: false, status, creator, source, data: { message } });

const actions = {
  fakeff5: {
    run: async (nicknames, flags = {}) => {
      const names = (nicknames || []).map((n) => String(n).trim()).filter(Boolean);
      if (names.length !== 5) return err('Isi lima nickname', 400);
      const params = Object.fromEntries(names.map((n, i) => ['nickname' + (i + 1), n]));

      try {
        const r = await axios.get(`${BASE}/api/fakeff5/`, {
          params,
          responseType: 'arraybuffer',
          timeout: 60000,
          validateStatus: () => true
        });

        const format = String(r.headers['content-type'] || '');
        if (r.status !== 200 || !format.startsWith('image/')) {
          return err('Gagal membuat gambar (HTTP ' + r.status + ')', r.status === 200 ? 502 : r.status);
        }

        const buffer = Buffer.from(r.data);
        const ext = format.split('/')[1].split(';')[0].replace('jpeg', 'jpg');
        const output = String(flags.output || `fakeff5.${ext}`);
        fs.writeFileSync(output, buffer);

        return ok({ nicknames: names, output, bytes: buffer.length, format });
      } catch (e) {
        return err(e.message);
      }
    }
  }
};

module.exports = { actions, creator, source };

if (require.main === module) {
  const args = process.argv.slice(2);
  const i = args.indexOf('--output');
  const flags = {};
  if (i > -1) flags.output = args.splice(i, 2)[1];

  if (args.length < 5 || args[0] === '--help') {
    console.log('Usage: node fakeff5.js <nick1> <nick2> <nick3> <nick4> <nick5> [--output hasil.png]');
  } else {
    actions.fakeff5.run(args, flags).then((res) => {
      console.log(JSON.stringify(res, null, 2));
      if (!res.ok) process.exitCode = 1;
    });
  }
}
