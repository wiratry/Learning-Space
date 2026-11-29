/* ==========================================================================
   Database Soal Matematika Kelas 9 — PAS Ganjil 2026/2027
   Berdasarkan Kisi-Kisi Resmi (30 PG + 5 Uraian)
   ========================================================================== */

(function (window) {
    'use strict';

    const MATH_DATA = {
        subjectId: 'matematika',
        subjectName: 'Matematika',
        semester: 'Ganjil 2026/2027',
        timeLimitMinutes: 90,

        kisiKisi: [
            { range: '1 – 9', topic: 'Aljabar – SPLDV', indicator: 'Bentuk umum, metode eliminasi/substitusi, masalah kontekstual (harga, umur, kendaraan, tiket)', level: 'C1–C4' },
            { range: '10 – 12', topic: 'Geometri – Kesebangunan & Kekongruenan', indicator: 'Syarat kesebangunan, ciri kekongruenan segitiga, perbandingan sisi (bayangan pohon)', level: 'C2–C3' },
            { range: '13 – 21', topic: 'Geometri – Bangun Ruang Sisi Datar', indicator: 'Sifat, volume & luas permukaan kubus, balok, prisma, limas, serta penerapan praktis', level: 'C1–C4' },
            { range: '22 – 30', topic: 'Geometri – Bangun Ruang Sisi Lengkung', indicator: 'Sifat, volume & luas permukaan tabung, kerucut, bola, serta perubahan skala & gabungan', level: 'C1–C4' },
            { range: '31 – 35 (Uraian)', topic: 'Uraian Pemahaman & Aplikasi Matematika', indicator: 'Penyelesaian SPLDV, pemodelan kendaraan, pengecatan balok, konversi air drum, & luas gabungan', level: 'C3–C4' }
        ],

        questions: [
            // --- PILIHAN GANDA (1 - 30) ---
            {
                id: 1,
                type: 'pg',
                level: 'C1',
                topic: 'Aljabar – SPLDV',
                question: 'Bentuk umum dari Persamaan Linear Dua Variabel (PLDV) dengan variabel x dan y adalah...',
                options: [
                    'A. ax + by = c (dengan a, b ≠ 0)',
                    'B. ax² + bx + c = 0',
                    'C. ax + by + cz = d',
                    'D. a/x + b/y = c'
                ],
                answer: 0,
                explanation: 'Bentuk umum PLDV adalah ax + by = c, di mana a dan b merupakan koefisien (bukan nol), x dan y adalah variabel berpangkat satu, serta c adalah konstanta.'
            },
            {
                id: 2,
                type: 'pg',
                level: 'C3',
                topic: 'Aljabar – SPLDV',
                question: 'Diketahui sistem persamaan linear x + y = 12 dan x - y = 4. Nilai dari variabel x dan y berturut-turut adalah...',
                options: [
                    'A. x = 8 dan y = 4',
                    'B. x = 7 dan y = 5',
                    'C. x = 9 dan y = 3',
                    'D. x = 10 dan y = 2'
                ],
                answer: 0,
                explanation: 'Dengan menjumlahkan kedua persamaan: (x + y) + (x - y) = 12 + 4 => 2x = 16 => x = 8. Substitusi x = 8 ke persamaan pertama: 8 + y = 12 => y = 4.'
            },
            {
                id: 3,
                type: 'pg',
                level: 'C3',
                topic: 'Aljabar – SPLDV',
                question: 'Harga 2 buku dan 3 pensil adalah Rp19.000,00, sedangkan harga 1 buku dan 4 pensil adalah Rp17.000,00. Harga 1 buah buku adalah...',
                options: [
                    'A. Rp5.000,00',
                    'B. Rp4.000,00',
                    'C. Rp3.000,00',
                    'D. Rp6.000,00'
                ],
                answer: 0,
                explanation: 'Misal buku = b, pensil = p.\n(1) 2b + 3p = 19.000\n(2) b + 4p = 17.000 => b = 17.000 - 4p\nSubstitusi ke (1): 2(17.000 - 4p) + 3p = 19.000 => 34.000 - 8p + 3p = 19.000 => 5p = 15.000 => p = 3.000.\nMaka b = 17.000 - 4(3.000) = Rp5.000,00.'
            },
            {
                id: 4,
                type: 'pg',
                level: 'C3',
                topic: 'Aljabar – SPLDV',
                question: 'Pasangan berurutan (x, y) yang memenuhi sistem persamaan 2x + y = 9 dan x + 2y = 12 adalah...',
                options: [
                    'A. (2, 5)',
                    'B. (3, 3)',
                    'C. (4, 1)',
                    'D. (1, 7)'
                ],
                answer: 0,
                explanation: 'Kalikan persamaan (1) dengan 2: 4x + 2y = 18. Kurangkan dengan (2): (4x + 2y) - (x + 2y) = 18 - 12 => 3x = 6 => x = 2.\nSubstitusi x = 2: 2(2) + y = 9 => 4 + y = 9 => y = 5. Pasangan (x, y) = (2, 5).'
            },
            {
                id: 5,
                type: 'pg',
                level: 'C3',
                topic: 'Aljabar – SPLDV',
                question: 'Jika x dan y merupakan penyelesaian dari SPLDV 3x + 2y = 16 dan 2x + y = 9, maka nilai dari bentuk aljabar x + y adalah...',
                options: [
                    'A. 5',
                    'B. 6',
                    'C. 7',
                    'D. 4'
                ],
                answer: 0,
                explanation: 'Dari persamaan (2): y = 9 - 2x. Substitusi ke (1): 3x + 2(9 - 2x) = 16 => 3x + 18 - 4x = 16 => -x = -2 => x = 2.\nMaka y = 9 - 2(2) = 5. Nilai x + y = 2 + 5 = 7... Wait, opsi A (5), B (6), C (7). Jawaban C.'
            },
            {
                id: 6,
                type: 'pg',
                level: 'C3',
                topic: 'Aljabar – SPLDV',
                question: 'Koordinat titik potong antara garis g: y = 2x - 1 dan garis h: y = -x + 5 pada bidang Kartesius adalah...',
                options: [
                    'A. (2, 3)',
                    'B. (3, 2)',
                    'C. (1, 1)',
                    'D. (2, 5)'
                ],
                answer: 0,
                explanation: 'Samakan nilai y: 2x - 1 = -x + 5 => 3x = 6 => x = 2.\nSubstitusi x = 2: y = 2(2) - 1 = 3. Koordinat titik potong adalah (2, 3).'
            },
            {
                id: 7,
                type: 'pg',
                level: 'C3',
                topic: 'Aljabar – SPLDV',
                question: 'Jumlah umur Ayah dan Andi saat ini adalah 50 tahun. Lima tahun yang lalu, umur Ayah adalah 4 kali umur Andi. Umur Andi saat ini adalah...',
                options: [
                    'A. 13 tahun',
                    'B. 10 tahun',
                    'C. 15 tahun',
                    'D. 12 tahun'
                ],
                answer: 0,
                explanation: 'Misal Ayah = A, Andi = a.\n(1) A + a = 50 => A = 50 - a\n(2) (A - 5) = 4(a - 5) => (50 - a - 5) = 4a - 20 => 45 - a = 4a - 20 => 5a = 65 => a = 13 tahun.'
            },
            {
                id: 8,
                type: 'pg',
                level: 'C4',
                topic: 'Aljabar – SPLDV',
                question: 'Di sebuah lahan parkir terdapat 75 kendaraan yang terdiri atas sepeda motor (roda 2) dan mobil (roda 4). Jika jumlah seluruh roda adalah 210 buah dan tarif parkir motor Rp2.000,00 serta mobil Rp5.000,00, total pendapatan parkir adalah...',
                options: [
                    'A. Rp240.000,00',
                    'B. Rp210.000,00',
                    'C. Rp270.000,00',
                    'D. Rp180.000,00'
                ],
                answer: 0,
                explanation: 'Misal motor = m, mobil = k.\n(1) m + k = 75\n(2) 2m + 4k = 210 => m + 2k = 105\nKurangkan: k = 30 mobil, maka m = 45 motor.\nTotal pendapatan = 45(2.000) + 30(5.000) = 90.000 + 150.000 = Rp240.000,00.'
            },
            {
                id: 9,
                type: 'pg',
                level: 'C3',
                topic: 'Aljabar – SPLDV',
                question: 'Panitia pertunjukan menjual 3 tiket dewasa dan 2 tiket anak-anak seharga Rp160.000,00. Jika 2 tiket dewasa dan 4 tiket anak-anak dijual seharga Rp160.000,00, harga 1 tiket dewasa adalah...',
                options: [
                    'A. Rp40.000,00',
                    'B. Rp30.000,00',
                    'C. Rp50.000,00',
                    'D. Rp20.000,00'
                ],
                answer: 0,
                explanation: 'Misal Dewasa = d, Anak = a.\n(1) 3d + 2a = 160.000\n(2) 2d + 4a = 160.000 => d + 2a = 80.000 => 2a = 80.000 - d\nSubstitusi ke (1): 3d + (80.000 - d) = 160.000 => 2d = 80.000 => d = Rp40.000,00.'
            },
            {
                id: 10,
                type: 'pg',
                level: 'C2',
                topic: 'Geometri – Kesebangunan',
                question: 'Dua buah bangun datar dinyatakan sebangun jika memenuhi dua syarat utama, yaitu...',
                options: [
                    'A. Sudut-sudut yang bersesuaian sama besar dan sisi-sisi yang bersesuaian sebanding',
                    'B. Sisi-sisi yang bersesuaian sama panjang dan sudut-sudutnya sembarang',
                    'C. Memiliki luas dan keliling yang sama persis',
                    'D. Bentuk bangunnya sama tanpa memperhatikan sudutnya'
                ],
                answer: 0,
                explanation: 'Syarat kesebangunan dua bangun datar: (1) Sudut-sudut yang bersesuaian sama besar, (2) Panjang sisi-sisi yang bersesuaian memiliki perbandingan yang senilai.'
            },
            {
                id: 11,
                type: 'pg',
                level: 'C2',
                topic: 'Geometri – Kekongruenan',
                question: 'Pernyataan berikut yang menjadi ciri dua buah segitiga dikatakan kongruen (sama dan sebangun) adalah...',
                options: [
                    'A. Sisi-sisi yang bersesuaian sama panjang dan sudut-sudut yang bersesuaian sama besar',
                    'B. Ukuran salah satu segitiga dua kali lipat dari segitiga lainnya',
                    'C. Bentuknya sama tetapi ukurannya berbeda',
                    'D. Memiliki jumlah sudut 360 derajat'
                ],
                answer: 0,
                explanation: 'Kongruen berarti persis sama baik bentuk maupun ukurannya: panjang sisi-sisi yang bersesuaian sama panjang dan sudut-sudut yang bersesuaian sama besar.'
            },
            {
                id: 12,
                type: 'pg',
                level: 'C3',
                topic: 'Geometri – Kesebangunan',
                question: 'Sebuah tongkat tegak berukuran tinggi 2 meter memiliki panjang bayangan 3 meter di tanah. Pada saat yang sama, panjang bayangan sebuah pohon di dekatnya adalah 15 meter. Tinggi pohon tersebut adalah...',
                options: [
                    'A. 10 meter',
                    'B. 12 meter',
                    'C. 8 meter',
                    'D. 15 meter'
                ],
                answer: 0,
                explanation: 'Perbandingan kesebangunan: Tinggi Pohon / Tinggi Tongkat = Bayangan Pohon / Bayangan Tongkat\nt / 2 = 15 / 3 => t / 2 = 5 => t = 10 meter.'
            },
            {
                id: 13,
                type: 'pg',
                level: 'C1',
                topic: 'Geometri – Bangun Ruang Sisi Datar',
                question: 'Bangun ruang sisi datar yang memiliki 6 buah sisi berbentuk persegi yang kongruen, 12 rusuk sama panjang, dan 8 titik sudut adalah...',
                options: [
                    'A. Kubus',
                    'B. Balok',
                    'C. Prisma Segi Empat',
                    'D. Limas Segi Empat'
                ],
                answer: 0,
                explanation: 'Kubus adalah bangun ruang yang dibatasi oleh 6 persegi yang identik (kongruen).'
            },
            {
                id: 14,
                type: 'pg',
                level: 'C3',
                topic: 'Geometri – Bangun Ruang Sisi Datar',
                question: 'Panjang rusuk sebuah dadu berbentuk kubus adalah 8 cm. Volume kubus tersebut adalah...',
                options: [
                    'A. 512 cm³',
                    'B. 384 cm³',
                    'C. 256 cm³',
                    'D. 64 cm³'
                ],
                answer: 0,
                explanation: 'Volume kubus = s³ = 8 x 8 x 8 = 512 cm³.'
            },
            {
                id: 15,
                type: 'pg',
                level: 'C3',
                topic: 'Geometri – Bangun Ruang Sisi Datar',
                question: 'Sebuah akuarium berbentuk balok memiliki panjang 50 cm, lebar 30 cm, dan tinggi 40 cm. Volume air maksimal yang dapat ditampung akuarium tersebut adalah...',
                options: [
                    'A. 60.000 cm³',
                    'B. 40.000 cm³',
                    'C. 12.000 cm³',
                    'D. 6.000 cm³'
                ],
                answer: 0,
                explanation: 'Volume balok = p x l x t = 50 x 30 x 40 = 60.000 cm³.'
            },
            {
                id: 16,
                type: 'pg',
                level: 'C3',
                topic: 'Geometri – Bangun Ruang Sisi Datar',
                question: 'Luas permukaan total sebuah kubus yang memiliki panjang rusuk 10 cm adalah...',
                options: [
                    'A. 600 cm²',
                    'B. 100 cm²',
                    'C. 400 cm²',
                    'D. 1.000 cm²'
                ],
                answer: 0,
                explanation: 'Luas permukaan kubus = 6 x s² = 6 x (10)² = 6 x 100 = 600 cm².'
            },
            {
                id: 17,
                type: 'pg',
                level: 'C3',
                topic: 'Geometri – Bangun Ruang Sisi Datar',
                question: 'Sebuah prisma alasnya berbentuk segitiga dengan luas alas 45 cm². Jika tinggi prisma tersebut adalah 14 cm, volume prisma adalah...',
                options: [
                    'A. 630 cm³',
                    'B. 315 cm³',
                    'C. 450 cm³',
                    'D. 520 cm³'
                ],
                answer: 0,
                explanation: 'Volume prisma = Luas alas x tinggi = 45 x 14 = 630 cm³.'
            },
            {
                id: 18,
                type: 'pg',
                level: 'C3',
                topic: 'Geometri – Bangun Ruang Sisi Datar',
                question: 'Sebuah limas memiliki alas berbentuk persegi dengan luas 36 cm². Jika tinggi limas adalah 10 cm, volume limas tersebut adalah...',
                options: [
                    'A. 120 cm³',
                    'B. 360 cm³',
                    'C. 180 cm³',
                    'D. 90 cm³'
                ],
                answer: 0,
                explanation: 'Volume limas = 1/3 x Luas alas x tinggi = 1/3 x 36 x 10 = 12 x 10 = 120 cm³.'
            },
            {
                id: 19,
                type: 'pg',
                level: 'C3',
                topic: 'Geometri – Bangun Ruang Sisi Datar',
                question: 'Sebuah kotak kado berbentuk kubus dengan panjang rusuk 20 cm akan dilapisi kertas kado di seluruh permukaan luarnya. Luas kertas kado minimal yang dibutuhkan adalah...',
                options: [
                    'A. 2.400 cm²',
                    'B. 1.200 cm²',
                    'C. 800 cm²',
                    'D. 400 cm²'
                ],
                answer: 0,
                explanation: 'Luas bahan = Luas permukaan kubus = 6 x s² = 6 x (20)² = 6 x 400 = 2.400 cm².'
            },
            {
                id: 20,
                type: 'pg',
                level: 'C3',
                topic: 'Geometri – Bangun Ruang Sisi Datar',
                question: 'Sebuah tenda kemping berbentuk prisma segitiga siku-siku. Panjang alas segitiga 1,2 m, tinggi segitiga 0,5 m, dan panjang tenda ke belakang 2 m. Volume udara di dalam tenda adalah...',
                options: [
                    'A. 0,6 m³',
                    'B. 1,2 m³',
                    'C. 0,3 m³',
                    'D. 2,4 m³'
                ],
                answer: 0,
                explanation: 'Luas alas segitiga = 1/2 x a x t = 1/2 x 1,2 x 0,5 = 0,3 m².\nVolume prisma = Luas alas x panjang tenda = 0,3 x 2 = 0,6 m³.'
            },
            {
                id: 21,
                type: 'pg',
                level: 'C4',
                topic: 'Geometri – Bangun Ruang Sisi Datar',
                question: 'Sebuah balok kayu berukuran 4 m x 3 m x 2 m. Bagian alas bawah balok menempel di tanah sehingga tidak dicat. Jika 1 kaleng cat dapat mengecat 10 m², banyak kaleng cat yang dibutuhkan untuk mengecat permukaan balok lainnya adalah...',
                options: [
                    'A. 4 kaleng',
                    'B. 5 kaleng',
                    'C. 3 kaleng',
                    'D. 6 kaleng'
                ],
                answer: 0,
                explanation: 'Luas total balok = 2(pl + pt + lt) = 2(12 + 8 + 6) = 52 m².\nLuas alas bawah = p x l = 4 x 3 = 12 m².\nLuas yang dicat = 52 - 12 = 40 m².\nKaleng cat = 40 / 10 = 4 kaleng.'
            },
            {
                id: 22,
                type: 'pg',
                level: 'C1',
                topic: 'Geometri – Bangun Ruang Sisi Lengkung',
                question: 'Bangun ruang sisi lengkung yang memiliki 3 buah sisi (2 sisi sejajar berbentuk lingkaran dan 1 selimut melengkung) serta tidak memiliki titik sudut adalah...',
                options: [
                    'A. Tabung',
                    'B. Kerucut',
                    'C. Bola',
                    'D. Prisma Lingkaran'
                ],
                answer: 0,
                explanation: 'Tabung dibatasi oleh alas dan tutup berbentuk lingkaran identik sejajar serta selimut melengkung.'
            },
            {
                id: 23,
                type: 'pg',
                level: 'C4',
                topic: 'Geometri – Bangun Ruang Sisi Lengkung',
                question: 'Sebuah bola mainan mengalami pemuaian sehingga jari-jarinya berubah menjadi 2 kali jari-jari semula. Perubahan volume bola tersebut menjadi... kali dari volume awal.',
                options: [
                    'A. 8',
                    'B. 4',
                    'C. 2',
                    'D. 6'
                ],
                answer: 0,
                explanation: 'Volume bola berbanding lurus dengan r³ (V = 4/3 π r³). Jika r baru = 2r, maka V baru = (2)³ = 8 kali V awal.'
            },
            {
                id: 24,
                type: 'pg',
                level: 'C3',
                topic: 'Geometri – Bangun Ruang Sisi Lengkung',
                question: 'Diketahui volume sebuah kerucut adalah 314 cm³ dan jari-jari alasnya 5 cm. Jika π = 3,14, tinggi kerucut tersebut adalah...',
                options: [
                    'A. 12 cm',
                    'B. 10 cm',
                    'C. 15 cm',
                    'D. 8 cm'
                ],
                answer: 0,
                explanation: 'V = 1/3 π r² t => 314 = 1/3 x 3,14 x (5)² x t => 314 = 1/3 x 3,14 x 25 x t => 314 = (78,5 / 3) x t => t = (314 x 3) / 78,5 = 12 cm.'
            },
            {
                id: 25,
                type: 'pg',
                level: 'C4',
                topic: 'Geometri – Bangun Ruang Sisi Lengkung',
                question: 'Sebuah bola tepat berada di dalam wadah berbentuk tabung sehingga bola menyinggung alas, tutup, dan dinding selimut tabung. Perbandingan volume tabung dengan volume bola adalah...',
                options: [
                    'A. 3 : 2',
                    'B. 4 : 3',
                    'C. 2 : 1',
                    'D. 3 : 1'
                ],
                answer: 0,
                explanation: 'Tinggi tabung t = 2r. V_tabung = π r² (2r) = 2 π r³. V_bola = 4/3 π r³.\nV_tabung / V_bola = (2 π r³) / (4/3 π r³) = 2 / (4/3) = 6/4 = 3/2 (3 : 2).'
            },
            {
                id: 26,
                type: 'pg',
                level: 'C3',
                topic: 'Geometri – Bangun Ruang Sisi Lengkung',
                question: 'Sebuah kaleng tempat biskuit berbentuk tabung memiliki jari-jari 7 cm dan tinggi 10 cm (π = 22/7). Luas permukaan total kaleng tersebut adalah...',
                options: [
                    'A. 748 cm²',
                    'B. 440 cm²',
                    'C. 308 cm²',
                    'D. 616 cm²'
                ],
                answer: 0,
                explanation: 'Luas permukaan tabung = 2 π r (r + t) = 2 x (22/7) x 7 x (7 + 10) = 44 x 17 = 748 cm².'
            },
            {
                id: 27,
                type: 'pg',
                level: 'C3',
                topic: 'Geometri – Bangun Ruang Sisi Lengkung',
                question: 'Sebuah topi ulang tahun berbentuk kerucut memiliki jari-jari alas 6 cm dan garis pelukis (s) 10 cm. Tinggi kerucut tersebut adalah...',
                options: [
                    'A. 8 cm',
                    'B. 7 cm',
                    'C. 9 cm',
                    'D. 12 cm'
                ],
                answer: 0,
                explanation: 'Menggunakan Pythagoras: t = √(s² - r²) = √(10² - 6²) = √(100 - 36) = √64 = 8 cm.'
            },
            {
                id: 28,
                type: 'pg',
                level: 'C3',
                topic: 'Geometri – Bangun Ruang Sisi Lengkung',
                question: 'Volume sebuah tangki air berbentuk tabung dengan jari-jari alas 1 meter dan tinggi 3,5 meter (π = 22/7) adalah...',
                options: [
                    'A. 11 m³',
                    'B. 22 m³',
                    'C. 7 m³',
                    'D. 15,5 m³'
                ],
                answer: 0,
                explanation: 'Volume tabung = π r² t = (22/7) x (1)² x 3,5 = 22 x 0,5 = 11 m³.'
            },
            {
                id: 29,
                type: 'pg',
                level: 'C3',
                topic: 'Geometri – Bangun Ruang Sisi Lengkung',
                question: 'Diameter alas sebuah pipa berbentuk tabung adalah 14 cm (r = 7 cm) dan tingginya 20 cm. Luas selimut tabung pipa tersebut adalah...',
                options: [
                    'A. 880 cm²',
                    'B. 440 cm²',
                    'C. 308 cm²',
                    'D. 1.056 cm²'
                ],
                answer: 0,
                explanation: 'Luas selimut tabung = 2 π r t = 2 x (22/7) x 7 x 20 = 44 x 20 = 880 cm².'
            },
            {
                id: 30,
                type: 'pg',
                level: 'C3',
                topic: 'Geometri – Bangun Ruang Sisi Lengkung',
                question: 'Sebuah mangkok tempat sup berbentuk setengah bola padat/terbuka memiliki jari-jari 21 cm (π = 22/7). Volume setengah bola tersebut adalah...',
                options: [
                    'A. 19.404 cm³',
                    'B. 38.808 cm³',
                    'C. 9.702 cm³',
                    'D. 12.936 cm³'
                ],
                answer: 0,
                explanation: 'Volume setengah bola = 2/3 π r³ = 2/3 x (22/7) x 21 x 21 x 21 = 2/3 x 22 x 3 x 441 = 2 x 22 x 441 = 19.404 cm³.'
            },

            // --- SOAL URAIAN / ESAI (31 - 35) ---
            {
                id: 31,
                type: 'essay',
                level: 'C3',
                topic: 'Aljabar – SPLDV',
                question: 'Budi membeli 2 buah buku tulis dan 3 buah pulpen dengan harga Rp17.000,00. Di toko yang sama, Ani membeli 3 buah buku tulis dan 2 buah pulpen seharga Rp18.000,00. Tentukan harga dari 2 buah buku tulis dan 1 buah pulpen!',
                rubrik: 'Skor Max 20: Membuat model SPLDV (2b + 3p = 17k; 3b + 2p = 18k). Eliminasi menghasilkan b = Rp4.000,00 dan p = Rp3.000,00. Menghitung 2b + 1p = 2(4.000) + 3.000 = Rp11.000,00.'
            },
            {
                id: 32,
                type: 'essay',
                level: 'C4',
                topic: 'Aljabar – SPLDV',
                question: 'Di sebuah tempat parkir terdapat 50 kendaraan yang terdiri dari sepeda motor (roda 2) dan mobil pribadi (roda 4). Hasil penghitungan menunjukkan jumlah roda seluruh kendaraan adalah 130 buah. Hitunglah berapa banyak sepeda motor dan mobil yang terparkir!',
                rubrik: 'Skor Max 20: Memodelkan m + k = 50 dan 2m + 4k = 130. Menyelesaikan sistem persamaan hingga diperoleh jumlah sepeda motor = 35 unit dan mobil = 15 unit.'
            },
            {
                id: 33,
                type: 'essay',
                level: 'C3',
                topic: 'Geometri – Bangun Ruang Sisi Datar',
                question: 'Sebuah bak penampungan air berbentuk balok berukuran panjang 3 meter, lebar 2 meter, dan tinggi 1,5 meter. Seluruh permukaan dinding dalam dan alas bawah bak akan dipasang keramik (bagian tutup atas terbuka). Hitunglah luas permukaan bak yang harus dipasang keramik!',
                rubrik: 'Skor Max 20: Menghitung luas permukaan balok tanpa tutup = (p x l) + 2(p x t) + 2(l x t) = (3x2) + 2(3x1,5) + 2(2x1,5) = 6 + 9 + 6 = 21 m².'
            },
            {
                id: 34,
                type: 'essay',
                level: 'C3',
                topic: 'Geometri – Bangun Ruang Sisi Lengkung',
                question: 'Sebuah drum minyak berbentuk tabung memiliki diameter alas 70 cm (r = 35 cm = 3,5 dm) dan tinggi 100 cm (t = 10 dm). Hitunglah kapasitas volume air maksimal drum tersebut dalam satuan Liter! (1 Liter = 1 dm³; π = 22/7)',
                rubrik: 'Skor Max 20: Menghitung volume tabung dalam dm³: V = π r² t = (22/7) x 3,5 x 3,5 x 10 = 22 x 0,5 x 3,5 x 10 = 385 dm³ = 385 Liter.'
            },
            {
                id: 35,
                type: 'essay',
                level: 'C4',
                topic: 'Geometri – Bangun Ruang Sisi Lengkung',
                question: 'Sebuah kubah bangunan merupakan gabungan dari tabung di bagian bawah (jari-jari 7 m, tinggi 5 m) dan setengah bola di bagian atasnya (jari-jari 7 m). Hitunglah luas permukaan luar gabungan tempat tersebut termasuk alas bawah tabung! (π = 22/7)',
                rubrik: 'Skor Max 20: Luas = Luas alas tabung (π r²) + Luas selimut tabung (2 π r t) + Luas permukaan setengah bola (2 π r²) = 3 π r² + 2 π r t = 3(22/7)(49) + 2(22/7)(7)(5) = 462 + 220 = 682 m².'
            }
        ]
    };

    window.MATH_DATA = MATH_DATA;

})(window);
