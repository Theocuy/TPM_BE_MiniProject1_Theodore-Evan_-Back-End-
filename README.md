# ☕ Kopi Nusantara

**TPM Back End — Mini Project 1**
Prototype aplikasi web sederhana untuk PT Kreativa Inovasi, dibuat dengan HTML & Vanilla JavaScript (ES Modules).

## Tema

Katalog biji kopi dari berbagai daerah di Indonesia. Pengguna bisa menambah, mengedit, dan menghapus data kopi (nama, daerah asal, harga per 250 gram, email supplier).

## Fitur

- Form dengan input `text`, `select`, `number`, `email`, lengkap dengan label dan pesan error validasi.
- Daftar kopi dirender dengan DOM (`createElement`, `textContent`), tanpa `innerHTML`, sehingga aman dari DOM-based XSS.
- Tambah, Edit, dan Hapus data in-memory (array of objects).
- Simulasi asynchronous dengan `Promise`, `setTimeout`, `async/await`, dan `try...catch` (simpan/hapus sesekali gagal 10% untuk mencoba penanganan error).
- JavaScript modern: arrow function, template literals, destructuring, spread operator, serta array methods `push`, `map`, `filter`, `find`, `findIndex`, `forEach`.

## Struktur Folder

```
TPM_BE_MiniProject1_Theodore Evan_ Back End/
├── index.html
├── css/style.css
├── src/
│   ├── data/state.js       # data manager (CRUD in-memory)
│   ├── utils/helpers.js    # format harga & validasi
│   ├── utils/asyncSim.js   # simulasi async
│   ├── ui/render.js        # manipulasi DOM
│   └── app.js              # event handler yang menghubungkan semuanya
├── .gitignore
├── package.json
└── README.md
```

## Cara Menjalankan

ES Modules tidak bisa dijalankan lewat `file://`, jadi gunakan Local Static Server:

1. Buka folder proyek di VS Code.
2. Install ekstensi **Live Server**.
3. Klik kanan `index.html` → **Open with Live Server**.

Atau lewat terminal: `npm start`.

Data hanya tersimpan di memori, jadi kembali ke data awal saat halaman di-refresh. Penyimpanan permanen dipelajari di Week 2.

---
Dibuat oleh: **Theodore Evan** — Back End
