# Papermorph Book

Repo private berisi `index.html` (halaman katalog) **beserta folder situs hasil Papermorph tiap buku** — buku-buku yang telah diubah menjadi pengalaman web interaktif dengan skill **Papermorph** (scroll story per bab + gambar canvas kode + narasi suara).

Struktur: `index.html` di root menautkan ke folder lokal tiap buku (`./<slug>/`, berisi halaman per bab, `audio/`, dan aset). Situs ini disiapkan untuk GitHub Pages di https://afman42.github.io/papermoph-book/ (menunggu Pages diaktifkan — repo private butuh plan berbayar, atau repo dijadikan public).

## Daftar buku

| Buku | Penulis | Unit | Folder |
|---|---|---:|---|
| Basic Internet Security | FLOSS Manuals | 46 | `./basic-internet-security/` |
| Defying Gravity | Paul Schatzkin | 83 | `./defying-gravity/` |
| Electroculture | Justin Christofleau (1927) | 16 | `./electroculture/` |
| Developer Experience | Addy Osmani | 11 | `./developer-experience/` |
| Palestine Speaks | eds. Cate Malek & Mateo Hoke | 18 | `./palestine-speaks/` |
| The Palestine Laboratory | Antony Loewenstein | 9 | `./palestine-laboratory/` |
| Ten Myths About Israel | Ilan Pappe | 13 | `./ten-myths-about-israel/` |
| The Case for Sanctions Against Israel | ed. Audrea Lim | 27 | `./the-case-for-sanctions-against-israel/` |
| Blaming the Victims | eds. Edward W. Said & Christopher Hitchens | 12 | `./blaming-the-victims/` |
| The Punishment of Gaza | Gideon Levy | 42 | `./the-punishment-of-gaza/` |

## Catatan

- Setiap buku diproses per bab: ringkasan → storyboard 10–15 langkah → gambar canvas kode → narasi **Edge TTS berbahasa Inggris** (gratis, tanpa API key).
- Teks kartu/narasi adalah ringkasan yang ditulis ulang, bukan salinan buku.
- Situs buku di just-wrapper.my.id sudah dihapus (3 Des 2026); repo ini sumber situsnya, disiapkan untuk GitHub Pages.
