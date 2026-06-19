# Portfolio Raihan Baddillah

Website portfolio pribadi statis untuk Raihan Baddillah. Desain mengikuti referensi dark futuristic dengan panel navy, aksen blue/cyan neon, sidebar vertikal glowing, partikel, cursor glow, project cards, modal detail, bilingual content, dan light mode.

## Struktur Folder

```text
portfolio-raihan/
|-- index.html
|-- css/
|   |-- style.css
|   |-- responsive.css
|   `-- animations.css
|-- js/
|   |-- main.js
|   |-- language.js
|   |-- particles.js
|   |-- theme.js
|   `-- projects.js
|-- assets/
|   |-- images/
|   |-- icons/
|   |-- projects/
|   `-- certificates/
`-- README.md
```

## Cara Menjalankan

1. Buka folder `portfolio-raihan`.
2. Klik dua kali `index.html`.
3. Website berjalan langsung di browser tanpa instalasi dependency.

## Lokasi Data yang Mudah Diedit

- Semua teks Bahasa Indonesia dan Bahasa Inggris: `js/language.js`
- Data proyek, kategori, teknologi, dan status link: `js/language.js` bagian `projects.items`
- Tampilan utama, warna, panel, sidebar, kartu, dan form: `css/style.css`
- Breakpoint desktop, tablet, dan mobile: `css/responsive.css`
- Efek reveal, floating, glow, dan reduced motion: `css/animations.css`

## Mengganti Nama Universitas

Buka `js/language.js`, lalu ganti:

```js
university: "[Nama Universitas]"
```

Ganti juga versi Inggris:

```js
university: "[University Name]"
```

## Mengganti Informasi Kontak

Buka `js/language.js`, lalu edit bagian `contact.items`.

Contoh data yang bisa diganti:

- `email@example.com`
- `linkedin.com/in/username`
- `github.com/username`
- `instagram.com/username`
- `[Tambahkan jika ingin digunakan]`

## Mengganti Gambar Avatar

Ganti file berikut dengan gambar baru:

```text
assets/images/avatar-futuristic.svg
```

Gunakan nama file yang sama agar HTML tidak perlu diubah. Jika ingin memakai file lain, ubah path gambar pada `index.html` bagian avatar.

## Mengganti Ilustrasi Skills

Ganti file:

```text
assets/images/robot-hand.svg
```

Ukuran ideal adalah rasio landscape, misalnya `640x420`.

## Mengganti Screenshot Proyek

Ganti file di folder:

```text
assets/projects/
```

Daftar file awal:

- `project-profile.svg`
- `project-tasks.svg`
- `project-schedule.svg`
- `project-books.svg`
- `project-library.svg`
- `project-calculator.svg`

Jika memakai nama file baru, ubah path `image` pada `js/language.js` bagian proyek yang sesuai.

## Mengaktifkan Link Demo dan GitHub

Pada `js/language.js`, setiap proyek memiliki:

```js
liveUrl: "",
githubUrl: ""
```

Isi dengan link asli ketika sudah tersedia. Jika masih kosong, tombol tetap tampil dengan status `Segera Hadir` atau `Coming Soon`.

## Mengganti Sertifikat

File placeholder sertifikat ada di:

```text
assets/certificates/certificate-placeholder.svg
```

Struktur kartu sertifikat sudah tersedia di section Certificates. Data contoh tidak mengklaim sertifikat asli.

## Catatan Form Kontak

Form kontak memiliki validasi, loading state, dan pesan sukses. Karena website ini statis tanpa backend, pengiriman pesan disimulasikan di front-end. Catatan ini juga tertulis di komentar `js/main.js`.

## Fitur yang Tersedia

- Sidebar navigation dengan active indicator
- Smooth scrolling
- Dark mode dan light mode dengan localStorage
- Bahasa Indonesia dan Inggris dengan localStorage
- Background particles
- Cursor glow untuk perangkat non-touch
- Scroll reveal animation
- Typing animation pada subjudul
- Project filter
- Project detail modal
- Blog article modal
- Certificates empty state dan card structure toggle
- Contact form validation
- Tombol kembali ke atas
- Responsive desktop, laptop, tablet, smartphone, dan smartphone kecil
