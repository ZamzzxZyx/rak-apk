/**
ᘎ 𝗡𝗮𝗺𝗲 : Free Fire Stalk
ᘎ 𝗖𝗿𝗲𝗮𝘁𝗼𝗿 : Azamzzx
ᘎ 𝗕𝗮𝘀𝗲 : https://api.nexadev.my(.)id
ᘎ 𝗦𝘂𝗺𝗯𝗲𝗿 : https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G
✎ 𝗡𝗼𝘁𝗲 : Eror? fix sendiri ya
**/

const axios = require('axios');

const BASE = 'https://api.nexadev.my.id';

async function ffStalk(id) {
  const uid = String(id || '').trim();
  if (!/^\d{5,15}$/.test(uid)) {
    return { ok: false, status: 400, message: 'UID harus berupa angka' };
  }

  try {
    const { data } = await axios.get(`${BASE}/api/ff`, {
      params: { id: uid },
      timeout: 30000
    });

    const p = data?.profile;
    if (!data?.ok || !p) {
      return { ok: false, status: 404, message: data?.message || 'Akun tidak ditemukan' };
    }

    return {
      ok: true,
      status: 200,
      data: {
        uid: p.uid,
        nickname: p.nickname,
        level: p.level,
        exp: p.exp,
        region: p.server || p.region,
        likes: p.likes,
        prime: p.prime?.level ?? 0,
        br: { points: p.ranks?.br?.points ?? 0, tier: p.ranks?.br?.tier || '-' },
        cs: { tier: p.ranks?.cs?.tier || '-', star: p.ranks?.cs?.star ?? 0 },
        booyahPass: p.booyahPass?.text || '-',
        creditScore: p.creditScore?.value ?? '-',
        clan: p.clan
          ? { name: p.clan.name, level: p.clan.level, member: `${p.clan.memberNum}/${p.clan.capacity}` }
          : null,
        pet: p.pet ? { name: p.pet.name, level: p.pet.level } : null,
        signature: p.signature || '-',
        dibuat: p.dates?.createdAtText || '-',
        lastLogin: p.dates?.lastLoginAtText || '-',
        avatar: p.avatar?.url || null
      }
    };
  } catch (e) {
    return {
      ok: false,
      status: e.response?.status || 500,
      message: e.response?.data?.message || e.message
    };
  }
}

module.exports = { ffStalk };

if (require.main === module) {
  const id = process.argv[2];
  if (!id) {
    console.log('Usage: node ffstalk.js <uid>');
  } else {
    ffStalk(id).then((res) => {
      console.log(JSON.stringify(res, null, 2));
      if (!res.ok) process.exitCode = 1;
    });
  }
}
