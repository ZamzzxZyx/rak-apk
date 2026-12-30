# Aulalys

Aplikasi pemutar musik untuk Android. Versi 2.7.

Tampilan memakai web Aulalys asli di dalam WebView. Pencarian, streaming, lirik, dan unduhan dijalankan kode Java di HP, tanpa server.

## Fitur

- Cari dan putar lagu dari YT Music
- Unduh lagu dan putar offline
- Lirik (lrclib.net), favorit, riwayat, playlist
- Liquid glass, splash screen, layar penuh, animasi

## Kebutuhan

- Android 8.0 (API 26) atau lebih baru
- Internet, kecuali untuk memutar lagu yang sudah diunduh

## Unduh dan putar offline

1. Putar lagu.
2. Buka menu titik tiga, pilih **Unduh lagu**.
3. Buka **Pustaka → Lagu offline**.

Lagu tersimpan di penyimpanan dalam aplikasi, dan ikut terhapus jika aplikasi dihapus.

## Keterbatasan

- Belum ada kontrol di notifikasi atau layar kunci
- Ekspor/impor cadangan dan simpan poster belum berfungsi
- Sampul dan lirik mungkin tidak tampil saat offline

## Struktur kode

| File | Isi |
|---|---|
| `assets/index.html` | Tampilan |
| `src/com/aulalys/app/MainActivity.java` | WebView dan API lokal |
| `src/com/aulalys/app/Api.java` | Pencarian, audio, lirik |
| `src/com/aulalys/app/Player.java` | Service dan unduhan |

## Build

Butuh JDK 17, `aapt`, `dalvik-exchange`, `zipalign`, `apksigner`, dan `android.jar` API 34.

```sh ANDROID_JAR=/path/android.jar sh build.sh ```

Hasil: `out/Aulalys.apk`. Jangan pakai lambda Java. `debug.keystore` tidak ikut di zip sumber, jadi build sendiri tidak bisa menimpa APK lama.

## Catatan

YT Music diakses lewat jalur tidak resmi, sehingga bisa berhenti bekerja sewaktu-waktu. Gunakan untuk keperluan pribadi dan hormati hak cipta.
