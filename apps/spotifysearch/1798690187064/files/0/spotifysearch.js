/**
ᘎ 𝗡𝗮𝗺𝗲 : Spotify Search
ᘎ 𝗖𝗿𝗲𝗮𝘁𝗼𝗿 : Azamzzx
ᘎ 𝗕𝗮𝘀𝗲 : https://api.nexadev.my(.)id
ᘎ 𝗦𝘂𝗺𝗯𝗲𝗿 : https://whatsapp.com/channel/0029Vb9a8Y3ISTkNjN6hXH2G
✎ 𝗡𝗼𝘁𝗲 : Eror? fix sendiri ya
**/

const axios = require('axios');

const BASE = 'https://api.nexadev.my.id';

async function spotifySearch(query) {
  const q = String(query || '').trim();
  if (!q) return { ok: false, status: 400, message: 'Isi judul lagu' };

  try {
    const { data } = await axios.get(`${BASE}/api/spotifyplay`, {
      params: { q },
      timeout: 30000
    });

    const s = data?.data;
    if (!data?.status || !s) {
      return { ok: false, status: 404, message: 'Lagu tidak ditemukan' };
    }

    return {
      ok: true,
      status: 200,
      data: {
        title: s.title,
        artist: s.artist,
        duration: s.duration,
        cover: s.cover,
        url: s.spotify_url,
        preview: s.preview || null
      }
    };
  } catch (e) {
    return { ok: false, status: e.response?.status || 500, message: e.message };
  }
}

module.exports = { spotifySearch };

if (require.main === module) {
  const query = process.argv.slice(2).join(' ');
  if (!query) {
    console.log('Usage: node spotifysearch.js <judul lagu>');
  } else {
    spotifySearch(query).then((res) => {
      console.log(JSON.stringify(res, null, 2));
      if (!res.ok) process.exitCode = 1;
    });
  }
}
