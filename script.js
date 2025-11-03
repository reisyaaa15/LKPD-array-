let nilaiSiswa = [80, 75, 90, 60, 85, 70];

// menampilkan nilai siswa
console.log("Nilai siswa:", nilaiSiswa);

// menghitung rata-rata
let total = nilaiSiswa.reduce((jumlah, nilai) => jumlah + nilai, 0);
let rataRata = total / nilaiSiswa.length;
console.log("Rata-rata nilai:", rataRata);

// menampilakn nilai nilai ≥ 75
let nilaiTinggi = nilaiSiswa.filter(nilai => nilai >= 75);
console.log("Nilai ≥ 75:", nilaiTinggi);

// menambah nilai baru nilai baru
nilaiSiswa.push(99);
console.log("Setelah tambah nilai baru:", nilaiSiswa);

// menghapus nilai trtentu (misal nilai ke-3)
nilaiSiswa.splice(2, 1); // hapus 1 elemen mulai dari indeks ke-2
console.log("Setelah hapus nilai tertentu:", nilaiSiswa);

// menampilkan semua hasil di console
console.log("=== Hasil Akhir ===");
console.log("Nilai siswa:", nilaiSiswa);
console.log("Rata-rata:", rataRata);
console.log("Nilai ≥ 75:", nilaiTinggi);

//penjelasan
//reduce untuk menghitung total seluruh nilai
//filter untuk menmpilkan nilai yg lbh besar sama dengan 75
//push untuk menambah nilai baru ke array
//splice utk menghapus elemen berdasarkan index

//pertanyaan dan jawaban pemantik
//mengapa kita memerlukan array? krna array dapat mnyimpan banyak data dalam satu variabel sehingga lbh efisien
//bagaimana array menghemat variabel? array dpt memuat banyak variabel untuk setiap data
//apa dampak data bertambah pada array? data dpt dikelola dengan mudah, ukuran array akan menyesuaikannya scra otomatis sehingga program lebih efisien
//strategi penampilan data tertentu? menggunakan metode filter, push, reduce, dan splice utk memilih data yg sesuai
//kesalahan umum penggunaan array? menentukan index elemen, lupa menmbah tanda kurung pd metode
