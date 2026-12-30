# Remove Background

> ⚠️ **BELUM DIUJI**
> APK sudah berhasil di-build dan ditandatangani, tetapi **belum dicoba di HP** dan **belum dites ke server**.
> Kalau ada error atau masalah, **segera lapor ke admin**.

Aplikasi Android (Java native) untuk menghapus background gambar.

## Info

| Info | Detail |
|---|---|
| Nama paket | `com.removebg.app` |
| Versi | 1.0 |
| Android minimum | 5.0 (API 21) |
| Izin | Internet |
| Server | https://www.removingbackground.io |
| Creator script asli | Rin imup |
| Sumber script | https://whatsapp.com/channel/0029Vb8SClgHQbRwhvyMDo0m |

## Fitur

- Splash screen: ikon dengan tulisan "Remove Background".
- Pilih gambar dari HP atau tempel URL gambar.
- Pratinjau hasil di latar kotak-kotak.
- Simpan hasil sebagai PNG.

## Cara Pasang

1. Salin `RemoveBackground.apk` ke HP.
2. Buka file tersebut, lalu izinkan "Instal dari sumber tidak dikenal".
3. Tekan **Instal**.

## Cara Pakai

1. Buka aplikasi.
2. Tekan **Pilih Gambar**, atau tempel URL gambar.
3. Tekan **Hapus Background** dan tunggu prosesnya.
4. Tekan **Simpan Hasil**.

Di Android 10 ke atas, hasil tersimpan di `Pictures/RemoveBackground`. Di versi lama, Anda memilih sendiri lokasinya.

## Batasan

- Hasil hanya resolusi preview. Menurut script asli, resolusi penuh wajib login di situsnya.
- Ukuran gambar dari HP maksimal 12 MB.
- Memakai endpoint tidak resmi, jadi sewaktu-waktu bisa berhenti berfungsi.
- Gambar yang diproses dikirim ke server removingbackground.io. Jangan unggah foto pribadi atau rahasia.

## Build dari Source

Ekstrak `RemoveBackground-source.zip`, lalu di Linux (Ubuntu) dengan JDK dan Android build tools jalankan:

```bash
sh build.sh
```

Hasilnya ada di `build/RemoveBackground.apk`. Simpan `release.keystore` supaya versi baru bisa dipasang sebagai update.

## 🛠️ Lapor Error ke Admin

Sertakan:

- Merek/tipe HP dan versi Android
- Langkah yang dilakukan sebelum error
- Tangkapan layar pesan error

**Kontak admin:** _(isi nomor WhatsApp atau email admin di sini)_
