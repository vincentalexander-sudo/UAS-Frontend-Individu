# Trip – Boats and Yacht Rental (React + Bootstrap)

Semua file ada langsung di `src/` (tanpa subfolder). CSS digabung di `src/App.css`.

## Cara pakai di proyek Vite sendiri
```bash
npm install bootstrap bootstrap-icons
```
Lalu salin semua file di `src/` ke proyek kamu (timpa `App.jsx`, `App.css`, `index.css`, `main.jsx`).
File latihan (`tambah.jsx`, `tambah_kurang.jsx`, `input_tek.jsx`) boleh dibiarkan.

## Menjalankan
```bash
npm install
npm run dev
```

## File di src/
| File | Isi |
|---|---|
| main.jsx | impor Bootstrap (CSS, ikon, JS) + render App |
| App.jsx | `useState` halaman aktif + fungsi `pindah` |
| App.css | seluruh styling (gabungan style.css lama) |
| index.css | dikosongkan |
| Navbar.jsx, Footer.jsx | dipakai semua halaman |
| Home.jsx, Yachts.jsx, Destinations.jsx, Contact.jsx | 4 halaman |
| HeroSlider.jsx | slider (useState) |
| KartuYacht.jsx, GridDestinasi.jsx | kartu yacht, mosaic CSS Grid |
| PesanCepat.jsx | widget useState (jumlah tamu + input) |
| PageHeader.jsx, SectionTitle.jsx | judul halaman / section |

## Tambahan: Tombol Scroll-Up + Chat (Tips & Trik)
| File | Isi |
|---|---|
| ScrollChat.jsx | tombol scroll-up (`window.scrollTo` smooth), tombol chat, dan modal Bootstrap form pesan |
| App.css (bagian bawah) | style `.scrollAtasBawah`, `.tombol-scroll`, `.tombol-chat` |

## Tambahan: Search card, About Us, Welcome (mengikuti desain template)
| File | Isi |
|---|---|
| PencarianKapal.jsx | kartu pencarian (Pick-Up, Drop-Up, Select Make, Search) menumpuk di bawah hero |
| TentangKami.jsx | About Us: foto + kotak biru di kiri, teks + daftar "Exciting Places / Different Yachts" di kanan |
| WelcomeBanner.jsx | banner foto lebar dengan kartu biru "Welcome!" |
| App.css (bagian bawah) | style `.search-*`, `.about-*`, `.welcome-*` |

## Tambahan: Halaman Home Two (dropdown Home > Home Two)
| File | Isi |
|---|---|
| HomeTwo.jsx | hero, Who We Are, Book For Activities + 4 komponen di bawah |
| HomeTwoDestinasi.jsx | The Perfect Destinations (mosaic) + Testimonial (slider 2 kartu, titik navigasi) |
| HomeTwoLayanan.jsx | Why Choose Us (9 kartu) + Yacht & Boats For All Seasons (6 kartu) |
| HomeTwoGaleri.jsx | Explore the beauty (galeri) + Meet Our Excellent Guides |
| HomeTwoHarga.jsx | Choose Your Pricing Plan + Recent blog & articles |
| App.css (bagian bawah) | style berawalan `.h2-` |

## Tambahan: Google Maps + Form Kontak, CTA di atas Footer
| File | Isi |
|---|---|
| GoogleMaps.jsx | bagian "Our Location": peta Google (iframe) + form Full Name, Email, Phone, Message. Validasi saat tombol Send ditekan (nama hanya huruf, email valid, telepon hanya angka 8–15 digit, pesan wajib). Pesan error muncul di bawah kolom (`is-invalid` + `invalid-feedback`) dan **Bootstrap Alert** sukses (hijau) / gagal (merah) |
| CtaSection.jsx | "Interested in Chartering Your Yacht?" – dipindah dari `Home.jsx` ke `App.jsx`, tepat di atas `<Footer />`, sehingga tampil di Home dan Home Two |
| Footer.jsx | 4 kolom (brand, Quicklinks, Get In Touch, Gallery = `col-lg-4/2/3/3`), copyright di baris sendiri `col-12` |
| App.css (bagian bawah) | style berawalan `.gm-` |

Peta dan CTA tidak ditampilkan di halaman **Yachts** dan **Contact** (lihat `tampilkanPetaDanCta` di `App.jsx`).

## Perbaikan
- `App.jsx` mengimpor `./googlemaps.jsx` (huruf kecil) padahal filenya tidak ada → build gagal. Sekarang `GoogleMaps.jsx`.
- `index.css` ternyata masih isi bawaan template Vite (judul `h1` jadi hampir hitam di hero, font root 18px, margin `<p>` hilang). Sekarang dikosongkan sesuai catatan di atas.
- Modal chat tidak menutup otomatis setelah pesan terkirim (ada dua salinan Bootstrap karena `import { Modal }` + `bootstrap.bundle`). Sekarang ditutup lewat tombol `data-bs-dismiss`.
- Footer: kolom tidak lagi terbalik (`flex-row-reverse` dihapus).
- Navbar: menu di layar kecil menutup setelah link diklik.
- Dropdown Rental Duration (Home) menutup saat klik di luar.
- Home Two: kotak "Book For Activities" memakai pilihan ukuran perahu (sebelumnya berisi Saab/Opel/Audi) dan wajib memilih sebelum Start Booking.
- `scrollIntoView` diberi pengecekan supaya tidak error jika id tujuan tidak ada; ditambah `favicon.png` dan `logo.png` di folder `public`.

## Tambahan: Halaman Blog Grid
| File | Isi |
|---|---|
| Blog.jsx | halaman Blog Grid (menu Blog → Blog Grid, juga tautan "Blog" di footer): 6 kartu artikel, grid 3 kolom |
| App.css (bagian bawah) | style `.bgrid-*` dan `.page-header-blog` |

## Animasi Home Two
- Who We Are + 4 kotak Book For Activities: semua masuk dari bawah.
- Perfect Destinations: pola sama dengan Home (judul/Bangladesh/Middle East dari kanan, UK/Dubai dari bawah, Switzerland/Thailand/Singapore dari kiri, tombol All Destinations zoom).
- Testimonial: foto zoom cepat (0,3 dtk), lalu judul; 2 kartu bisa digeser / klik dot untuk bertukar posisi, otomatis tiap 5 detik; hover kartu: garis cyan tebal kiri-kanan + glow.
- Why Choose Us: judul dari atas; kolom kiri dari kiri dan kolom kanan dari kanan (lambat ke cepat ke bawah); kolom tengah: atas dari atas, dua lainnya dari bawah.
