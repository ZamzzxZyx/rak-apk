/**
ᘎ 𝗡𝗮𝗺𝗲 : Fake FF Duo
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
  fakeffduo: {
    run: async (nickname1, nickname2, flags = {}) => {
      const a = String(nickname1 || '').trim();
      const b = String(nickname2 || '').trim();
      if (!a || !b) return err('Isi dua nickname', 400);

      try {
        const r = await axios.get(`${BASE}/fakeffduo`, {
          params: { nickname1: a, nickname2: b },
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
        const output = String(flags.output || `fakeffduo.${ext}`);
        fs.writeFileSync(output, buffer);

        return ok({ nickname1: a, nickname2: b, output, bytes: buffer.length, format });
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

  if (args.length < 2 || args[0] === '--help') {
    console.log('Usage: node fakeffduo.js <nickname1> <nickname2> [--output hasil.png]');
  } else {
    actions.fakeffduo.run(args[0], args[1], flags).then((res) => {
      console.log(JSON.stringify(res, null, 2));
      if (!res.ok) process.exitCode = 1;
    });
  }
}
