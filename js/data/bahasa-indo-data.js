/* ==========================================================================
   Database Soal Bahasa Indonesia Kelas 9 — PAS Ganjil 2026/2027
   Berdasarkan Kisi-Kisi Resmi HOTS C4–C6 (40 PG + 5 Esai)
   ========================================================================== */

(function (window) {
    'use strict';

    const INDO_DATA = {
        subjectId: 'bahasa-indonesia',
        subjectName: 'Bahasa Indonesia',
        semester: 'Ganjil 2026/2027',
        timeLimitMinutes: 90,

        kisiKisi: [
            { range: '1 – 7', topic: 'Teks Deskripsi', indicator: 'Menganalisis ketepatan penggambaran objek, mengevaluasi pilihan kata, & memperbaiki teks', level: 'C4–C6' },
            { range: '8 – 14', topic: 'Mengubah Cerpen menjadi Teks Prosedur', indicator: 'Menganalisis peristiwa, menyusun langkah logis, & mengevaluasi hasil transformasi', level: 'C4–C6' },
            { range: '15 – 20', topic: 'Praktik Wawancara', indicator: 'Mengevaluasi pertanyaan, menganalisis jawaban narasumber, & menyusun pertanyaan tindak lanjut', level: 'C4–C6' },
            { range: '21 – 25', topic: 'Menulis Esai', indicator: 'Mengevaluasi argumen, mengembangkan gagasan, & memperbaiki struktur esai', level: 'C4–C6' },
            { range: '26 – 33', topic: 'Teks Rekon', indicator: 'Menganalisis jenis, struktur, sudut pandang, & ketepatan informasi teks rekon', level: 'C4–C6' },
            { range: '34 – 40', topic: 'Fakta, Opini, dan Asumsi', indicator: 'Mengklasifikasikan, menganalisis, & mengevaluasi pernyataan berdasarkan bukti', level: 'C4–C6' },
            { range: '41 – 45 (Esai)', topic: 'Uraian HOTS Bahasa Indonesia', indicator: 'Evaluasi deskripsi, prosedur dari cerita, pertanyaan wawancara kritis, perbaikan esai, & opini/asumsi', level: 'C4–C6' }
        ],

        questions: [
            // --- PILIHAN GANDA (1 - 40) ---
            {
                id: 1,
                type: 'pg',
                level: 'C4',
                topic: 'Teks Deskripsi',
                question: 'Perhatikan paragraf berikut!\n"Taman sekolah kami sangat asri. Di tengah taman berdiri pohon beringin yang rindang dengan dedaunan hijau pekat. Suasana di bawahnya begitu sejuk karena angin berembus perlahan membelai pipi."\nKalimat yang paling efektif untuk melengkapi deskripsi pancaindra pendengaran pada teks di atas adalah...',
                options: [
                    'A. Gesekan dedaunan menghasilkan cicitan dan gemerisik lembut yang menenangkan.',
                    'B. Aroma bunga kamboja yang mekar tercium sangat harum di sekeliling taman.',
                    'C. Batang pohon beringin itu terasa kasar saat disentuh dengan telapak tangan.',
                    'D. Bunga-bunga kecil berwarna merah mekar dengan indahnya di pinggir kolam.'
                ],
                answer: 0,
                explanation: 'Konstruksi deskripsi meminta pancaindra pendengaran. Kalimat "gemerisik lembut dedaunan" secara tepat menyasar indra pendengaran melengkapi penglihatan dan perabaan.'
            },
            {
                id: 2,
                type: 'pg',
                level: 'C5',
                topic: 'Teks Deskripsi',
                question: 'Analisis penggunaan pilihan kata (diksi) pada kalimat berikut:\n"Pemandangan laut di pantai itu sangat membanting tulang dengan kilauan air emas."\nEvaluasi perbaikan diksi yang tepat agar kesan deskripsi objek menjadi logis adalah...',
                options: [
                    'A. Mengganti "membanting tulang" menjadi "memukau pandangan"',
                    'B. Mengganti "kilauan air emas" menjadi "air laut biasa"',
                    'C. Menghilangkan kata "pemandangan laut"',
                    'D. Mengganti "pantai itu" menjadi "danau tersebut"'
                ],
                answer: 0,
                explanation: 'Ungkapan "membanting tulang" adalah idiom untuk bekerja keras, bukan kata sifat estetika deskriptif. Diksi yang tepat adalah "memukau pandangan".'
            },
            {
                id: 3,
                type: 'pg',
                level: 'C4',
                topic: 'Teks Deskripsi',
                question: 'Bacalah kutipan deskripsi berikut!\n"Ruang perpustakaan sekolah baru dikembangkan. Rak-rak buku tertata rapi sesuai kategori. Pencahayaan dari jendela kaca memancar sempurna menyinari ruang baca."\nSudut pandang pengamatan yang digunakan oleh penulis dalam penggambaran objek tersebut adalah...',
                options: [
                    'A. Obyektif keruangan (spasial) berpola dari luar ke dalam',
                    'B. Subyektif emosional tokoh utama',
                    'C. Kronologis berdasarkan urutan waktu',
                    'D. Imajinatif fiktif'
                ],
                answer: 0,
                explanation: 'Penulis mendeskripsikan tata letak fisik secara objektif berpola spasial (ruangan, rak, dan pencahayaan).'
            },
            {
                id: 4,
                type: 'pg',
                level: 'C6',
                topic: 'Teks Deskripsi',
                question: 'Perhatikan kalimat rumpang berikut!\n"Di sudut halaman sekolah, tempat sampah dipilah menjadi tiga warna [...]."\nKalimat perbaikan terbaik untuk memperjelas aspek kebersihan lingkungan (mindful & meaningful) adalah...',
                options: [
                    'A. yaitu hijau untuk organik, kuning untuk anorganik, dan merah untuk bahan berbahaya agar mudah didaur ulang',
                    'B. yang dibeli dari toko peralatan sekolah minggu lalu',
                    'C. tetapi belum ada siswa yang mau membuang sampah pada tempatnya',
                    'D. sehingga pemandangan di sekitar taman menjadi sangat berwarna-warni'
                ],
                answer: 0,
                explanation: 'Kalimat A secara bernalar (C6) melengkapi teks deskripsi berorientasi aksi lingkungan yang bermakna dan jelas.'
            },
            {
                id: 5,
                type: 'pg',
                level: 'C4',
                topic: 'Teks Deskripsi',
                question: 'Manakah dari paragraf berikut yang menunjukkan ketepatan hubungan kausalitas dalam teks deskripsi lingkungan?',
                options: [
                    'A. Karena drainase di belakang kantin dibersihkan secara rutin setiap Jumat, tidak ada genangan air dan aroma tak sedap di area makan.',
                    'B. Kantin sekolah sangat ramai sebab cat temboknya berwarna biru muda.',
                    'C. Pohon mangga itu berbuah lebat sehingga murid-murid belajar di dalam kelas.',
                    'D. Bangku taman terbuat dari besi maka siswa membawa bekal dari rumah.'
                ],
                answer: 0,
                explanation: 'Opsi A memiliki hubungan sebab-akibat (kausalitas) yang logis dan nyata antara kebersihan drainase dengan ketiadaan genangan/bau.'
            },
            {
                id: 6,
                type: 'pg',
                level: 'C5',
                topic: 'Teks Deskripsi',
                question: 'Evaluasi kelemahan paragraf deskripsi berikut:\n"Gedung aula sekolah kami sangat megah. Atapnya berbentuk limas tinggi. Warna temboknya hijau muda. Di samping aula ada lapangan basket."\nKekurangan utama paragraf di atas adalah...',
                options: [
                    'A. Kalimat-kalimatnya terlalu pendek dan kurang memanfaatkan kata sifat penceritaan yang padu (kohesi rendah)',
                    'B. Tidak ada objek yang dideskripsikan',
                    'C. Penggunaan ejaan dan tanda baca seluruhnya salah',
                    'D. Objek yang dideskripsikan terlalu banyak yaitu lima gedung'
                ],
                answer: 0,
                explanation: 'Paragraf tersebut terkesan patah-patah karena menggunakan kalimat-kalimat tunggal tanpa konjungsi atau peluasan deskriptif yang kohesif.'
            },
            {
                id: 7,
                type: 'pg',
                level: 'C4',
                topic: 'Teks Deskripsi',
                question: 'Perhatikan fragmen deskripsi peristiwa kebersihan:\n"Siswa kelas IX-A bahu-membahu membersihkan kaca jendela. Diki mengelap debu tebal, sementara Rani mengeringkannya dengan koran bekas."\nKata kerja aksi yang menandai aktivitas mendalam (meaningful learning) pada teks di atas adalah...',
                options: [
                    'A. Bahu-membahu, mengelap, dan mengeringkan',
                    'B. Kelas IX-A dan jendela',
                    'C. Debu tebal dan koran bekas',
                    'D. Sementara dan dengan'
                ],
                answer: 0,
                explanation: 'Kata kerja aksi aktif mencakup tindakan kolaboratif "bahu-membahu", "mengelap", dan "mengeringkan".'
            },
            {
                id: 8,
                type: 'pg',
                level: 'C4',
                topic: 'Transformasi Cerpen ke Prosedur',
                question: 'Bacalah kutipan cerpen berikut!\n"Reno mengambil kompos dari kantong plastik. Ia mencampurkannya dengan tanah sekam dengan perbandingan satu banding satu sebelum memasukkannya ke dalam pot bibit cabai."\nJika urutan peristiwa dalam cerpen di atas ditransformasikan menjadi teks prosedur, langkah kerja pertamanya adalah...',
                options: [
                    'A. Campurkan tanah sekam dan pupuk kompos dengan perbandingan 1:1',
                    'B. Siramlah bibit cabai yang sudah ditanam dengan air secukupnya',
                    'C. Lubangi bagian bawah pot plastik dengan paku panas',
                    'D. Pindahkan pot ke tempat yang terkena sinar matahari langsung'
                ],
                answer: 0,
                explanation: 'Transformasi narasi naratif Reno ke kalimat perintah prosedur aksi adalah mencampurkan tanah sekam dan kompos perbandingan 1:1.'
            },
            {
                id: 9,
                type: 'pg',
                level: 'C5',
                topic: 'Transformasi Cerpen ke Prosedur',
                question: 'Evaluasi ketepatan konjungsi urutan dalam teks prosedur hasil transformasi cerita:\n"(1) Pertama, siapkan alat daur ulang. (2) Kedua, potong botol bekas. (3) Selanjutnya, cat permukaan botol. (4) Meskipun demikian, jemur hingga kering."\nPerbaikan konjungsi pada langkah ke-(4) yang paling logis adalah...',
                options: [
                    'A. Mengganti "Meskipun demikian" menjadi "Setelah itu" atau "Terakhir"',
                    'B. Mengganti "Kedua" menjadi "Sebab"',
                    'C. Mengganti "Selanjutnya" menjadi "Karena"',
                    'D. Menghilangkan kata "Pertama"'
                ],
                answer: 0,
                explanation: '"Meskipun demikian" adalah konjungsi pertentangan antarkalimat, tidak cocok untuk tahap penutup prosedur. Harusnya "Terakhir" atau "Setelah itu".'
            },
            {
                id: 10,
                type: 'pg',
                level: 'C4',
                topic: 'Transformasi Cerpen ke Prosedur',
                question: 'Kutipan cerita: "Maya menyaring larutan kunyit yang telah ditumbuk menggunakan kain tipis agar serat kasarnya tidak ikut ke dalam wadah jus."\nCiri bahasa teks prosedur berupa kalimat imperatif bernalar yang tepat dari kutipan di atas adalah...',
                options: [
                    'A. Saringlah larutan kunyit menggunakan kain tipis agar serat halus terpisah!',
                    'B. Maya sedang menyaring larutan kunyit di dapur sekolah.',
                    'C. Mengapa larutan kunyit harus disaring dengan kain tipis?',
                    'D. Larutan kunyit adalah salah satu indikator asam basa alami.'
                ],
                answer: 0,
                explanation: 'Kalimat imperatif ditandai dengan partikel akhiran lah/kan ("Saringlah...") dan berfokus pada petunjuk teknis.'
            },
            {
                id: 11,
                type: 'pg',
                level: 'C6',
                topic: 'Transformasi Cerpen ke Prosedur',
                question: 'Disajikan urutan acak langkah pembuatan pupuk organik cair dari sampah buah:\n(1) Tutup rapat wadah dan simpan di tempat teduh selama 14 hari.\n(2) Masukkan potongan sampah kulit buah ke dalam ember.\n(3) Larutkan molase/gula merah dan EM4 ke dalam air.\n(4) Tuangkan larutan gula dan EM4 ke dalam ember berisi sampah buah.\nUrutan alur prosedur yang paling logis dan benar adalah...',
                options: [
                    'A. (2) – (3) – (4) – (1)',
                    'B. (3) – (1) – (2) – (4)',
                    'C. (1) – (2) – (3) – (4)',
                    'D. (4) – (2) – (3) – (1)'
                ],
                answer: 0,
                explanation: 'Langkah sistematis: Memasukkan bahan (2) -> Membuat larutan pengaktif (3) -> Menuang larutan (4) -> Mengeramkan/menutup wadah (1).'
            },
            {
                id: 12,
                type: 'pg',
                level: 'C4',
                topic: 'Transformasi Cerpen ke Prosedur',
                question: 'Manakah dari pernyataan berikut yang membedakan struktur teks narasi cerpen dengan teks prosedur hasil transformasi?',
                options: [
                    'A. Cerpen berstruktur orientasi-komplikasi-resolusi; prosedur berstruktur tujuan-bahan/alat-langkah kerja',
                    'B. Cerpen menggunakan kalimat imperatif; prosedur menggunakan dialog antar tokoh',
                    'C. Cerpen selalu berisi fakta nyata; prosedur berisi khayalan',
                    'D. Cerpen dan prosedur memiliki struktur paragraf yang persis sama'
                ],
                answer: 0,
                explanation: 'Struktur naratif alur cerpen adalah orientasi-komplikasi-resolusi, sedangkan prosedur instruksional berstruktur Tujuan - Bahan/Alat - Langkah-langkah.'
            },
            {
                id: 13,
                type: 'pg',
                level: 'C5',
                topic: 'Transformasi Cerpen ke Prosedur',
                question: 'Seorang siswa mengubah cerita "Membuat Biopori Sekolah" menjadi teks prosedur, namun ia lupa mencantumkan takaran bahan cair pengurai. Dampak evaluatif terhadap kualitas teks prosedur tersebut adalah...',
                options: [
                    'A. Pembaca akan kesulitan mengaplikasikan langkah kerja secara presisi karena petunjuk takaran tidak jelas',
                    'B. Teks prosedur otomatis berubah menjadi teks esai',
                    'C. Cerita menjadi lebih menarik dipentaskan',
                    'D. Teks tersebut tidak dapat dibaca sama sekali'
                ],
                answer: 0,
                explanation: 'Informasi spesifik takaran/ukuran pada bahan dalam teks prosedur sangat vital untuk presisi keberhasilan tindakan pembaca.'
            },
            {
                id: 14,
                type: 'pg',
                level: 'C4',
                topic: 'Transformasi Cerpen ke Prosedur',
                question: 'Berdasarkan cerita pendek tentang pengolahan sampah plastik, kalimat rincian alat dan bahan yang paling lengkap untuk bagian awal teks prosedur adalah...',
                options: [
                    'A. Alat dan bahan: 2 buah botol plastik bekas, gunting tajam, lem tembak, dan cat akrilik.',
                    'B. Cara kerja dilakukan di ruang kelas IX bersama kelompok.',
                    'C. Mengapa kita harus memanfaatkan limbah sampah plastik?',
                    'D. Setelah semua siap, potonglah bagian tengah botol plastik.'
                ],
                answer: 0,
                explanation: 'Pilihan A mencantumkan rincian konkret Alat dan Bahan secara mendetail untuk bagian pembuka prosedur.'
            },
            {
                id: 15,
                type: 'pg',
                level: 'C5',
                topic: 'Praktik Wawancara',
                question: 'Siswa kelas IX akan melakukan wawancara dengan Kepala Desa mengenai penanganan sampah warga. Pertanyaan wawancara bernalar tinggi (HOTS C5) yang paling mendalam adalah...',
                options: [
                    'A. Bagaimana evaluasi Bapak terhadap efektivitas program pemilahan sampah mandiri warga dan apa kendala terbesarnya?',
                    'B. Siapa nama lengkap Bapak dan sejak kapan menjabat sebagai Kepala Desa?',
                    'C. Jam berapa petugas kebersihan biasanya mengangkut sampah di desa ini?',
                    'D. Apakah sampah itu baunya menyengat atau tidak?'
                ],
                answer: 0,
                explanation: 'Pertanyaan A meminta evaluasi, analisis efektivitas program, dan identifikasi akar masalah (HOTS), bukan sekadar data faktual singkat.'
            },
            {
                id: 16,
                type: 'pg',
                level: 'C4',
                topic: 'Praktik Wawancara',
                question: 'Simak petikan wawancara berikut!\nPewawancara: "Berapa banyak ton sampah plastik yang berhasil diolah fasilitas TPS3R ini per bulan?"\nNarasumber: "Sekitar 4 hingga 5 ton per bulan, dikelola menjadi pelet plastik berkualitas."\nInformasi penting yang dapat disimpulkan dari jawaban narasumber di atas adalah...',
                options: [
                    'A. Kapasitas pengolahan daur ulang sampah plastik TPS3R mencapai 4–5 ton per bulan.',
                    'B. TPS3R hanya menerima sampah daur ulang kertas dan kaca.',
                    'C. Warga desa menghasilkan 50 ton sampah setiap minggunya.',
                    'D. Fasilitas TPS3R akan ditutup bulan depan karena kekurangan biaya.'
                ],
                answer: 0,
                explanation: 'Kesimpulan logis sesuai jawaban narasumber: daya olah daur ulang sampah plastik berada pada kisaran 4–5 ton tiap bulannya.'
            },
            {
                id: 17,
                type: 'pg',
                level: 'C6',
                topic: 'Praktik Wawancara',
                question: 'Apabila narasumber menjawab: "Sebagian warga masih enggan memilah sampah karena menganggapnya menyita waktu."\nPertanyaan tindak lanjut (follow-up question) bernalar yang paling tepat diajukan pewawancara adalah...',
                options: [
                    'A. Terobosan atau edukasi seperti apa yang telah direncanakan desa untuk mengubah pola pikir masyarakat tersebut?',
                    'B. Mengapa warga tidak menyukai bau sampah organik?',
                    'C. Berapa harga tempat sampah warna kuning di pasaran?',
                    'D. Siapa nama warga yang enggan memilah sampah tersebut?'
                ],
                answer: 0,
                explanation: 'Pertanyaan tindak lanjut C6 berfokus pada solusi konstruktif (terobosan/edukasi) mengatasi hambatan psikologis warga.'
            },
            {
                id: 18,
                type: 'pg',
                level: 'C4',
                topic: 'Praktik Wawancara',
                question: 'Manakah dari pernyataan berikut yang mencerminkan etika sopan santun dan kesadaran (mindful) saat melakukan wawancara?',
                options: [
                    'A. Meminta izin merekam, mendengarkan jawaban tanpa memotong pembicaraan, dan mengucapkan terima kasih',
                    'B. Memotong penjelasan narasumber jika jawabannya dirasa terlalu panjang',
                    'C. Mengajukan pertanyaan tanpa membuat janji temu terlebih dahulu',
                    'D. Mengabaikan jawaban narasumber dan sibuk bermain ponsel'
                ],
                answer: 0,
                explanation: 'Etika wawancara berkesadaran tinggi (mindful) mencakup izin merekam, aktif mendengarkan tanpa interupsi negatif, dan apreasiasi.'
            },
            {
                id: 19,
                type: 'pg',
                level: 'C5',
                topic: 'Praktik Wawancara',
                question: 'Bacalah kutipan dialog wawancara acak berikut!\n(1) Pewawancara mengucapkan salam dan tujuan kedatangan.\n(2) Pewawancara mengajukan pertanyaan inti sesuai tema.\n(3) Pewawancara mengonfirmasi catatan dan merangkum poin penting.\n(4) Pewawancara menyampaikan apresiasi dan salam penutup.\nUrutan tahapan pelaksanaan wawancara yang ideal adalah...',
                options: [
                    'A. (1) – (2) – (3) – (4)',
                    'B. (2) – (1) – (4) – (3)',
                    'C. (3) – (2) – (1) – (4)',
                    'D. (1) – (3) – (2) – (4)'
                ],
                answer: 0,
                explanation: 'Urutan kronologis struktur wawancara: Pembukaan & Tujuan (1) -> Pertanyaan Inti (2) -> Konfirmasi Rangkuman (3) -> Penutup & Apresiasi (4).'
            },
            {
                id: 20,
                type: 'pg',
                level: 'C4',
                topic: 'Praktik Wawancara',
                question: 'Dalam laporan hasil wawancara, bagian yang berisi identitas narasumber, waktu pelaksanaan, dan topik utama dialog dikelompokkan ke dalam struktur...',
                options: [
                    'A. Pendahuluan / Identitas Wawancara',
                    'B. Kesimpulan Esai',
                    'C. Solusi Konflik Cerpen',
                    'D. Daftar Lampiran Foto'
                ],
                answer: 0,
                explanation: 'Pendahuluan laporan wawancara memuat tema/topik, nama narasumber, waktu, tempat, dan tujuan wawancara.'
            },
            {
                id: 21,
                type: 'pg',
                level: 'C5',
                topic: 'Menulis Esai',
                question: 'Bacalah penggalan argumen esai berikut!\n"Penggunaan kantong plastik sekali pakai di lingkungan sekolah harus dilarang total karena memicu penumpukan limbah tak terurai yang mencemari tanah."\nEvaluasi kekuatan argumen di atas adalah...',
                options: [
                    'A. Sangat kuat karena memiliki klaim tegas yang didukung alasan dampak lingkungan yang rasional',
                    'B. Lemah karena tidak mengandung opini pribadi penulis',
                    'C. Salah karena kantong plastik sangat murah harganya',
                    'D. Kurang tepat karena sekolah tidak menghasilkan sampah'
                ],
                answer: 0,
                explanation: 'Argumen esai tersebut kuat karena mengandung pendirian tegas (klaim) yang ditopang oleh alasan ilmiah (limbah tak terurai mencemari tanah).'
            },
            {
                id: 22,
                type: 'pg',
                level: 'C6',
                topic: 'Menulis Esai',
                question: 'Perhatikan tesis esai berikut:\n"Gerakan membawa botol minum sendiri (tumbler) di sekolah tidak hanya mengurangi sampah plastik, tetapi juga melatih literasi finansial siswa."\nKalimat pengembang (argumen pendukung) yang paling relevan untuk tesis di atas adalah...',
                options: [
                    'A. Dengan membawa tumbler, siswa dapat menghemat uang saku harian yang biasanya dipakai membeli minuman kemasan.',
                    'B. Botol plastik kemasan memiliki berbagai merk dan rasa buah manis.',
                    'C. Harga tumbler di toko grosir bervariasi sesuai warna dan bahan.',
                    'D. Banyak siswa yang lupa menaruh tempat minumnya di bawah meja.'
                ],
                answer: 0,
                explanation: 'Kalimat A secara langsung mendukung klaim tesis mengenai aspek hemat uang/literasi finansial dari membawa tumbler.'
            },
            {
                id: 23,
                type: 'pg',
                level: 'C4',
                topic: 'Menulis Esai',
                question: 'Struktur esai yang memuat tesis (pandangan umum), deretan argumen pendukung, dan penegasan ulang (kesimpulan) secara berturut-turut adalah...',
                options: [
                    'A. Pendahuluan (Tesis) – Isi (Rangkaian Argumen) – Penutup (Simpulan)',
                    'B. Orientasi – Komplikasi – Resolusi',
                    'C. Pernyataan Umum – Urutan Sebab Akibat – Interpretasi',
                    'D. Tujuan – Langkah-Langkah – Penutup'
                ],
                answer: 0,
                explanation: 'Struktur standar penulisan esai kritis terdiri dari Pendahuluan (Tesis), Isi (Argumen & Bukti), dan Penutup (Penegasan Ulang Simpulan).'
            },
            {
                id: 24,
                type: 'pg',
                level: 'C5',
                topic: 'Menulis Esai',
                question: 'Bacalah kalimat esai berikut!\n"Pemerintah sekolah sudah seharusnya memfasilitasi tempat sampah organik dan anorganik di setiap depan kelas."\nEvaluasi aspek kebahasaan kata kerja modalitas dalam kalimat di atas bertujuannya untuk...',
                options: [
                    'A. Menyatakan usulan atau rekomendasi yang bernilai saran kuat',
                    'B. Memerintah pembaca dengan ancaman sanksi',
                    'C. Menceritakan kejadian masa lalu',
                    'D. Menanyakan kepastian waktu'
                ],
                answer: 0,
                explanation: 'Kata "seharusnya" merupakan kata modalitas rekomendasi/saran solutif dalam teks eksposisi dan esai.'
            },
            {
                id: 25,
                type: 'pg',
                level: 'C6',
                topic: 'Menulis Esai',
                question: 'Manakah dari perbaikan paragraf simpulan esai berikut yang paling persuasif dan berkesadaran (mindful learning)?',
                options: [
                    'A. Kesimpulannya, menjaga kebersihan sekolah adalah tanggung jawab bersama; tindakan kecil memilah sampah hari ini menentukan kelestarian bumi esok.',
                    'B. Jadi begitu saja pembahasan esai ini, semoga pembaca paham dan tidak membuang sampah lagi.',
                    'C. Akhir kata, sampah plastik itu sangat banyak dan sukar dibersihkan.',
                    'D. Demikian esai ini dibuat agar nilai Bahasa Indonesia saya bagus.'
                ],
                answer: 0,
                explanation: 'Opsi A menyimpulkan esai secara sintetis, persuasif, mendalam (meaningful), dan berorientasi refleksi aksi nyata.'
            },
            {
                id: 26,
                type: 'pg',
                level: 'C4',
                topic: 'Teks Rekon',
                question: 'Teks rekon (recount text) yang menceritakan kembali peristiwa masa lalu berdasarkan fakta pengalaman pribadi atau sejarah faktual yang benar-benar terjadi dinamakan teks rekon...',
                options: [
                    'A. Rekon Faktual / Pribadi',
                    'B. Rekon Imajinatif Fiktif',
                    'C. Rekon Spekulatif',
                    'D. Teks Prosedur Kompleks'
                ],
                answer: 0,
                explanation: 'Teks rekon faktual/pribadi menceritakan peristiwa sejarah atau pengalaman nyata berdasarkan fakta urutan waktu.'
            },
            {
                id: 27,
                type: 'pg',
                level: 'C4',
                topic: 'Teks Rekon',
                question: 'Bacalah teks rekon berikut!\n"Pada hari Sabtu lalu, SMP Negeri 3 Mengwi mengadakan kegiatan aksi bersih pantai di Kuta. Seluruh siswa kelas IX berkumpul pukul 06.00 WITA dengan membawa perlengkapan daur ulang."\nBagian struktur teks rekon di atas tergolong ke dalam...',
                options: [
                    'A. Orientasi (Pengenalan Tokoh, Waktu, dan Tempat)',
                    'B. Urutan Peristiwa (Events)',
                    'C. Reorientasi (Penilaian Pengalaman)',
                    'D. Resolusi Konflik'
                ],
                answer: 0,
                explanation: 'Bagian pembuka yang mengenalkan peristiwa (aksi bersih pantai), pelaku (siswa IX), waktu (Sabtu lalu, 06.00 WITA), dan tempat dinamakan Orientasi.'
            },
            {
                id: 28,
                type: 'pg',
                level: 'C5',
                topic: 'Teks Rekon',
                question: 'Simak paragraf rekon berikut:\n"(1) Kami mengumpulkan 15 karung sampah plastik. (2) Setelah itu, kami memilah sampah cair dan kering. (3) Pengalaman ini membuat kami makin sadar pentingnya melestarikan laut."\nKalimat ke-(3) dalam struktur teks rekon berfungsi sebagai...',
                options: [
                    'A. Reorientasi (Kesan pribadi/refleksi penutup)',
                    'B. Orientasi awal cerita',
                    'C. Langkah-langkah prosedur',
                    'D. Konflik utama cerita'
                ],
                answer: 0,
                explanation: 'Reorientasi merupakan bagian akhir teks rekon yang berisi pendapat pribadi, pandangan, atau refleksi penutup penulis atas peristiwa.'
            },
            {
                id: 29,
                type: 'pg',
                level: 'C4',
                topic: 'Teks Rekon',
                question: 'Manakah dari kata konjungsi temporal berikut yang biasa menandai urutan kejadian pada teks rekon menceritakan pengalaman?',
                options: [
                    'A. Mula-mula, kemudian, setelah itu, dan akhirnya',
                    'B. Jika, apabila, seandainya, dan jikalau',
                    'C. Walaupun, meskipun, dan kendatipun',
                    'D. Supaya, agar, dan demi'
                ],
                answer: 0,
                explanation: 'Konjungsi temporal (urutan waktu): mula-mula, kemudian, setelah itu, akhirnya.'
            },
            {
                id: 30,
                type: 'pg',
                level: 'C5',
                topic: 'Teks Rekon',
                question: 'Evaluasi ketepatan sudut pandang penulis pada teks rekon pribadi berikut:\n"Saya melihat Ahmad dan Dedi mengangkat kardus bekas ke atas truk daur ulang."\nSudut pandang pengencerita yang digunakan adalah...',
                options: [
                    'A. Orang pertama sebagai pengamat ("Saya")',
                    'B. Orang ketiga serbatahula ("Ia/Merekam")',
                    'C. Orang kedua seruan ("Kamu")',
                    'D. Sudut pandang campuran fiktif'
                ],
                answer: 0,
                explanation: 'Kata ganti "Saya" yang menceritakan aktivitas orang lain menunjukkan sudut pandang orang pertama pelaku sampingan/pengamat.'
            },
            {
                id: 31,
                type: 'pg',
                level: 'C4',
                topic: 'Teks Rekon',
                question: 'Perhatikan penggalan teks rekon sejarah berikut!\n"Pada tanggal 17 Agustus 1945, Ir. Soekarno membacakan naskah Proklamasi Kemerdekaan Indonesia di Jalan Pegangsaan Timur No. 56 Jakarta."\nInformasi faktual yang disajikan dalam kutipan di atas menanyakan unsur...',
                options: [
                    'A. Kapan, Siapa, Apa, dan Di mana',
                    'B. Mengapa dan Bagaimana saja',
                    'C. Berapa harga dan ukuran',
                    'D. Akibat dan solusi'
                ],
                answer: 0,
                explanation: 'Teks memuat unsur Kapan (17 Agustus 1945), Siapa (Ir. Soekarno), Apa (pembacaan Proklamasi), dan Di mana (Jl. Pegangsaan Timur 56).'
            },
            {
                id: 32,
                type: 'pg',
                level: 'C6',
                topic: 'Teks Rekon',
                question: 'Guna meningkatkan daya tarik laporan rekon kegiatan penanaman pohon sekolah, kalimat reorientasi berkesadaran yang paling bermakna adalah...',
                options: [
                    'A. Menanam satu pohon hari ini adalah investasi oksigen dan kehidupan bagi generasi masa depan sekolah kami.',
                    'B. Kegiatan penanaman pohon selesai pukul 12.00 dan kami semua pulang ke rumah.',
                    'C. Pohon yang ditanam harganya cukup mahal di tempat bibit.',
                    'D. Kebanyakan siswa merasa lelah karena tanahnya sangat keras.'
                ],
                answer: 0,
                explanation: 'Opsi A menyajikan refleksi bernilai mendalam (meaningful) dan bermakna tinggi bagi teks rekon.'
            },
            {
                id: 33,
                type: 'pg',
                level: 'C4',
                topic: 'Teks Rekon',
                question: 'Penggunaan kata kerja mental (verba mental) yang menggambarkan perasaan tokoh dalam teks rekon tampak pada kalimat...',
                options: [
                    'A. Kami merasa bangga dapat berkontribusi dalam lomba kebersihan kelas.',
                    'B. Siswa berlari mengelilingi lapangan bola.',
                    'C. Budi mencuci tempat sampah hingga bersih.',
                    'D. Petugas sampah mengangkut sampah ke TPS.'
                ],
                answer: 0,
                explanation: 'Verba mental merepresentasikan respons persepsi/perasaan, seperti kata "merasa bangga".'
            },
            {
                id: 34,
                type: 'pg',
                level: 'C4',
                topic: 'Fakta, Opini, dan Asumsi',
                question: 'Bacalah kalimat berikut!\n"SMP Negeri 3 Mengwi memenangkan penghargaan Sekolah Adiwiyata Tingkat Kabupaten pada tahun 2025 berdasarkan Surat Keputusan Dinas Pendidikan."\nPernyataan di atas dapat diklasifikasikan sebagai...',
                options: [
                    'A. Fakta (dapat dibuktikan dengan dokumen resmi dan data empiris)',
                    'B. Opini pribadi tanpa dasar',
                    'C. Asumsi subjektif penonton',
                    'D. Ramalan masa depan'
                ],
                answer: 0,
                explanation: 'Kalimat A memuat data teruji, tanggal pasti, dan bukti rujukan resmi (SK Dinas) sehingga dikategorikan sebagai Fakta.'
            },
            {
                id: 35,
                type: 'pg',
                level: 'C5',
                topic: 'Fakta, Opini, dan Asumsi',
                question: 'Cermati kalimat berikut!\n"Menurut saya, kegiatan Jumat Bersih di sekolah adalah acara paling menyenangkan dibanding pelajaran di dalam kelas."\nEvaluasi jenis pernyataan tersebut adalah...',
                options: [
                    'A. Opini (mengandung tanggapan/perasaan subjektif ditandai frasa "Menurut saya")',
                    'B. Fakta mutlak sains',
                    'C. Data statistik laporan',
                    'D. Peraturan perundang-undangan'
                ],
                answer: 0,
                explanation: 'Penggunaan frasa "Menurut saya" dan penilaian emosional "paling menyenangkan" merupakan ciri utama Opini.'
            },
            {
                id: 36,
                type: 'pg',
                level: 'C4',
                topic: 'Fakta, Opini, dan Asumsi',
                question: 'Manakah dari pernyataan berikut yang merupakan bentuk Asumsi (dugaan awal yang belum tentu benar sebelum dibuktikan)?',
                options: [
                    'A. Tampaknya siswa yang tidak membawa tumbler hari ini belum tahu adanya peraturan pembatasan botol plastik.',
                    'B. Jumlah siswa kelas IX-A adalah 32 orang.',
                    'C. Luas lapangan sekolah kami adalah 400 meter persegi.',
                    'D. Ujian Penilaian Akhir Semester dilaksanakan tanggal 1 Desember.'
                ],
                answer: 0,
                explanation: 'Penggunaan kata "Tampaknya" menandai Asumsi (anggapan awal sebelum diverifikasi data pasti).'
            },
            {
                id: 37,
                type: 'pg',
                level: 'C5',
                topic: 'Fakta, Opini, dan Asumsi',
                question: 'Bacalah paragraf berikut!\n"(1) Udara pagi ini terasa sangat dingin. (2) Suhu udara di Mengwi tercatat 22 derajat Celsius pada pukul 06.00 WITA. (3) Mungkin sebentar lagi hujan akan turun."\nAnalisis urutan jenis pernyataan (1), (2), dan (3) secara berurutan adalah...',
                options: [
                    'A. Opini – Fakta – Asumsi',
                    'B. Fakta – Opini – Asumsi',
                    'C. Asumsi – Fakta – Opini',
                    'D. Opini – Asumsi – Fakta'
                ],
                answer: 0,
                explanation: '(1) "Sangat dingin" = Opini penilaian; (2) "22°C pukul 06.00" = Fakta terukur; (3) "Mungkin sebentar lagi..." = Asumsi/Dugaan.'
            },
            {
                id: 38,
                type: 'pg',
                level: 'C6',
                topic: 'Fakta, Opini, dan Asumsi',
                question: 'Bagaimana cara terbaik mengevaluasi kebenaran sebuah informasi berita di media sosial agar kita tidak terjebak fakta palsu (hoaks)?',
                options: [
                    'A. Memeriksa kredibilitas sumber berita, menelaah bukti fakta pendukung, dan tidak langsung membagikannya',
                    'B. Langsung membagikannya ke grup obrolan jika judulnya heboh',
                    'C. Percaya sepenuhnya pada berita yang disukai banyak orang',
                    'D. Mengabaikan seluruh informasi berita di internet'
                ],
                answer: 0,
                explanation: 'Langkah kritis mengevaluasi berita: verifikasi sumber resmi, cek kesesuaian fakta-bukti, dan menerapkan sikap mindful (berkesadaran).'
            },
            {
                id: 39,
                type: 'pg',
                level: 'C4',
                topic: 'Fakta, Opini, dan Asumsi',
                question: 'Manakah kalimat berikut yang sepenuhnya berupa Fakta ilmiah?',
                options: [
                    'A. Plastik PET membutuhkan waktu hingga ratusan tahun untuk terurai secara alami di dalam tanah.',
                    'B. Makanan organik rasanya jauh lebih enak dibanding makanan biasa.',
                    'C. Lingkungan sekolah kita sepertinya akan menjadi juara pertama.',
                    'D. Belajar Bahasa Indonesia adalah kegiatan paling membanggakan.'
                ],
                answer: 0,
                explanation: 'Opsi A merupakan fakta sains teruji mengenai periode degradasi polimer plastik PET.'
            },
            {
                id: 40,
                type: 'pg',
                level: 'C5',
                topic: 'Fakta, Opini, dan Asumsi',
                question: 'Perhatikan pernyataan: "Semua siswa yang terlambat pasti malas belajar."\nEvaluasi kritis terhadap kekeliruan logika (logical fallacy) pernyataan di atas adalah...',
                options: [
                    'A. Pernyataan tersebut adalah asumsi keliru yang menggeneralisasi tanpa melihat alasan objektif (seperti kendala transportasi)',
                    'B. Pernyataan tersebut fakta hukum yang berlaku di seluruh sekolah',
                    'C. Pernyataan tersebut opini yang sangat tepat dan terbukti 100%',
                    'D. Pernyataan tersebut tidak memiliki kelemahan apa pun'
                ],
                answer: 0,
                explanation: 'Kalimat tersebut melakukan prasangka menggeneralisasi (overgeneralization) tanpa dasar verifikasi fakta individual.'
            },

            // --- SOAL ESAI / URAIAN (41 - 45) ---
            {
                id: 41,
                type: 'essay',
                level: 'C5',
                topic: 'Teks Deskripsi',
                question: 'Bacalah penggalan teks deskripsi berikut:\n"Kantin sekolah kami menjual berbagai makanan. Ada meja dan kursi kayu di sana. Suasananya ramai saat istirahat."\nEvaluasilah kekurangan paragraf deskripsi di atas dari aspek pancaindra dan kerapian diksi, kemudian tuliskan kembali paragraf perbaikannya agar menjadi teks deskripsi yang hidup dan memikat!',
                rubrik: 'Skor Max 20: Mampu menganalisis kekurangan (ketiadaan keterlibatan pancaindra spesifik dan diksi umum). Menyusun perbaikan paragraf dengan mengintegrasikan penciuman/pendengaran/penglihatan secara harmonis.'
            },
            {
                id: 42,
                type: 'essay',
                level: 'C6',
                topic: 'Transformasi Cerpen ke Prosedur',
                question: 'Ubahlah kutipan cerpen berikut menjadi sebuah teks prosedur yang sistematis (Lengkapi dengan Judul, Tujuan, Alat & Bahan, serta Langkah-Langkah berurutan!):\n"Rian ingin membuat kompos dari dedaunan kering di bawah pohon perindang sekolah. Ia mengumpulkan daun-daun gugur, mencacahnya hingga kecil, lalu memasukkannya ke dalam komposter. Setelah itu, ia menyiramkan sedikit larutan gula dan menutupnya rapat-rapat."',
                rubrik: 'Skor Max 20: Mampu mentransformasi teks narasi menjadi teks prosedur lengkap (Judul, Tujuan, Alat & Bahan rincian, serta kalimat imperatif urutan langkah 1-4 secara runtut).'
            },
            {
                id: 43,
                type: 'essay',
                level: 'C5',
                topic: 'Praktik Wawancara',
                question: 'Kalian bertugas mewawancarai Petugas Kebersihan Sekolah terkait pengelolaan sampah plastik kantin.\n1. Susunlah 2 pertanyaan wawancara tingkat tinggi (HOTS) yang mendalam!\n2. Tuliskan 1 pertanyaan tindak lanjut (follow-up) berbasis perkiraan jawaban tantangan pengolahan sampah!',
                rubrik: 'Skor Max 20: Menuliskan 2 pertanyaan HOTS (C5-C6) yang berfokus pada akar masalah/evaluasi program, serta 1 pertanyaan tindak lanjut solutif yang relevan.'
            },
            {
                id: 44,
                type: 'essay',
                level: 'C6',
                topic: 'Menulis Esai',
                question: 'Perhatikan Tesis Esai berikut:\n"Pengurangan penggunaan kertas (paperless) dalam tugas ujian sekolah berbasis digital merupakan langkah krusial menjaga kelestarian hutan dan meningkatkan efisiensi belajar."\nKembangkanlah tesis di atas menjadi 1 Paragraf Argumen Pendukung (Isi Esai) yang kuat disertai alasan logis dan fakta pendukung!',
                rubrik: 'Skor Max 20: Berhasil mengelaborasi tesis menjadi paragraf argumen kohesif-koheren dengan menyajikan alasan dampak penebangan pohon dan efisiensi digitalisasi.'
            },
            {
                id: 45,
                type: 'essay',
                level: 'C5',
                topic: 'Fakta, Opini, dan Asumsi',
                question: 'Tentukan jenis pernyataan (Fakta, Opini, atau Asumsi) dari 3 kalimat berikut serta berikan alasan kritis pembuktiannya!\na. "SMP Negeri 3 Mengwi memiliki 18 ruang kelas dan 1 laboratorium IPA."\nb. "Pelajaran Bahasa Indonesia merupakan mata pelajaran yang paling menyenangkan di sekolah."\nc. "Siswa yang jarang membaca di perpustakaan sepertinya kurang menyukai buku sastra."',
                rubrik: 'Skor Max 20: Tepat mengidentifikasi (a. Fakta - ada bukti fisik empiris; b. Opini - perasaan subjektif; c. Asumsi - dugaan awal belum terverifikasi) beserta alasan analitisnya.'
            }
        ]
    };

    window.INDO_DATA = INDO_DATA;

})(window);
