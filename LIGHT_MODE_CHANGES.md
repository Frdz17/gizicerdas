# Perubahan Mode Light - GiziCerdas

## Ringkasan Perubahan

Aplikasi GiziCerdas telah dimodifikasi untuk selalu menggunakan mode light, terlepas dari pengaturan dark/light mode browser. Perubahan ini dilakukan untuk menghilangkan background hitam yang sering muncul saat browser dalam mode dark.

## File yang Dimodifikasi

### 1. `app/layout.tsx`
- Mengubah `defaultTheme` dari "system" menjadi "light"
- Menonaktifkan `enableSystem` dengan mengatur ke `false`
- Menambahkan `forcedTheme="light"` untuk memaksa tema light

### 2. `app/globals.css`
- Menambahkan CSS untuk memaksa `color-scheme: light`
- Menambahkan override untuk memastikan background selalu terang
- Menambahkan CSS untuk mengoverride semua variabel dark mode dengan nilai light mode

### 3. `styles/globals.css`
- Menerapkan perubahan yang sama seperti `app/globals.css`

### 4. `components/ui/alert.tsx`
- Menghapus referensi `dark:` dari variant destructive

### 5. `tailwind.config.ts`
- Menonaktifkan `darkMode: ["class"]` dengan mengomentarinya

## Efek Perubahan

1. **Background Konsisten**: Aplikasi akan selalu memiliki background terang, bahkan saat browser dalam mode dark
2. **Warna Teks Konsisten**: Teks akan selalu berwarna gelap untuk kontras yang baik
3. **Komponen UI Konsisten**: Semua komponen UI akan menggunakan skema warna light
4. **Tidak Ada Flicker**: Tidak ada lagi perubahan tema yang tiba-tiba saat halaman dimuat

## Cara Kerja

1. **ThemeProvider**: Memaksa tema light melalui `forcedTheme="light"`
2. **CSS Override**: Menggunakan `!important` untuk mengoverride semua variabel dark mode
3. **Color Scheme**: Mengatur `color-scheme: light` untuk mencegah browser mengubah warna sistem
4. **Tailwind Config**: Menonaktifkan dark mode di level konfigurasi

## Testing

Untuk memastikan perubahan berfungsi:
1. Buka browser dan setel ke mode dark
2. Akses aplikasi GiziCerdas
3. Verifikasi bahwa aplikasi tetap menggunakan mode light
4. Periksa bahwa tidak ada background hitam yang muncul

## Catatan

- Perubahan ini bersifat permanen dan tidak dapat diubah oleh pengguna
- Semua komponen UI akan konsisten menggunakan skema warna light
- Performa aplikasi tidak terpengaruh oleh perubahan ini 