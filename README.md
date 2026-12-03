# Papermorph Book

Repo private berisi `index.html` (halaman katalog) **beserta folder situs hasil Papermorph tiap buku** — buku-buku yang telah diubah menjadi pengalaman web interaktif dengan skill **Papermorph** (scroll story per bab + gambar canvas kode + narasi suara).

Struktur: `index.html` di root menautkan ke folder lokal tiap buku (`./<slug>/`, berisi halaman per bab, `audio/`, dan aset), dan tiap kartu juga menautkan ke situs publiknya di just-wrapper.my.id.

## Daftar buku

| Buku | Penulis | Unit | Situs publik |
|---|---|---:|---|
| Basic Internet Security | FLOSS Manuals | 46 | https://just-wrapper.my.id/basic-internet-security/ |
| Defying Gravity | Paul Schatzkin | 83 | https://just-wrapper.my.id/defying-gravity/ |
| Electroculture | Justin Christofleau (1927) | 16 | https://just-wrapper.my.id/electroculture/ |
| Developer Experience | Addy Osmani | 11 | https://just-wrapper.my.id/developer-experience/ |
| Palestine Speaks | eds. Cate Malek & Mateo Hoke | 18 | https://just-wrapper.my.id/palestine-speaks/ |
| The Palestine Laboratory | Antony Loewenstein | 9 | https://just-wrapper.my.id/palestine-laboratory/ |
| Ten Myths About Israel | Ilan Pappe | 13 | https://just-wrapper.my.id/ten-myths-about-israel/ |
| The Case for Sanctions Against Israel | ed. Audrea Lim | 27 | https://just-wrapper.my.id/the-case-for-sanctions-against-israel/ |
| Blaming the Victims | eds. Edward W. Said & Christopher Hitchens | 12 | https://just-wrapper.my.id/blaming-the-victims/ |
| The Punishment of Gaza | Gideon Levy | 42 | https://just-wrapper.my.id/the-punishment-of-gaza/ |

## Catatan

- Setiap buku diproses per bab: ringkasan → storyboard 10–15 langkah → gambar canvas kode → narasi **Edge TTS berbahasa Inggris** (gratis, tanpa API key).
- Teks kartu/narasi adalah ringkasan yang ditulis ulang, bukan salinan buku.
- Situs-situs di atas dilayani dari VPS di just-wrapper.my.id; repo ini hanya katalognya.
