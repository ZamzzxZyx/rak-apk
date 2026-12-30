# VELORA

Aplikasi Android native (Java) untuk mengunduh, mengelola, dan memutar media. Versi 1.3.0.

## Fitur

- Unduh dari TikTok, Instagram, Facebook, Threads, YouTube, Pinterest, RedNote, Shopee, atau link file langsung
- Deteksi link dari clipboard, menu Bagikan, dan unduh massal
- Cari video YouTube lewat judul
- Album dengan penampil foto/video (geser, zoom) dan pemutar audio
- Riwayat unduhan, statistik, mode gelap, opsi hanya Wi-Fi
- Tampilan liquid glass abu-abu, splash screen, animasi transisi

## Kebutuhan

- Android 8.0 (API 26) atau lebih baru
- Internet untuk mengunduh

## Cara pakai

1. Salin link media.
2. Buka VELORA lalu tempel link di Beranda.
3. Tekan **Unduh**, pilih format.
4. Lihat hasilnya di **Album**. Di Android 10+ file ada di folder Download.

## Struktur kode

| File | Isi |
|---|---|
| `src/com/velora/MainActivity.java` | Halaman, unduhan, album |
| `src/com/velora/Resolver.java` | Pengambil link media per platform |
| `src/com/velora/Viewer.java` | Penampil layar penuh |
| `src/com/velora/Glass.java`, `Liquid.java`, `Shine.java` | Efek kaca dan kilau |

## Build

Butuh JDK 17, `aapt`, `dalvik-exchange`, `zipalign`, `apksigner`, dan `android.jar` API 34.

```sh
ANDROID_JAR=/path/android.jar sh build.sh
```

Hasil: `out/VELORA.apk`. Jangan pakai lambda Java, karena `dx` tidak menerjemahkannya dan aplikasi akan force close.

`debug.keystore` tidak ikut di zip sumber. Build sendiri memakai kunci baru, jadi aplikasi lama harus dihapus dulu sebelum dipasang.

## Catatan

- Sumber unduhan adalah layanan pihak ketiga dan bisa berubah atau mati kapan saja.
- Unduh hanya konten milikmu atau yang sudah diizinkan.
