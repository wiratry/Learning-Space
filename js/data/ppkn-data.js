/* ==========================================================================
   Database Soal PPKn Kelas 9 — SAS Ganjil 2026/2027
   Berdasarkan Kisi-Kisi Resmi SMP N 3 Mengwi (40 PG + 5 Uraian)
   ========================================================================== */

(function (window) {
    'use strict';

    const PPKN_DATA = {
        subjectId: 'ppkn',
        subjectName: 'PPKn',
        semester: 'Ganjil 2026/2027',
        timeLimitMinutes: 90,

        kisiKisi: [
            { range: '1 – 4', topic: 'Semangat Pancasila dalam Kehidupan Bernegara', indicator: 'Komitmen pendiri negara, Pancasila sebagai Dasar Negara, Pandangan Hidup, & Ideologi Negara', level: 'C1–C2' },
            { range: '5 – 8', topic: 'Hubungan Pancasila dengan UUD NRI 1945 & Bhinneka Tunggal Ika', indicator: 'Pengamalan nilai Pancasila, pokok kaidah fundamental negara, & penjabaran dalam pasal', level: 'C1–C3' },
            { range: '9 – 15', topic: 'Hak, Kewajiban, & Tantangan Pemenuhannya', indicator: 'Pelaksanaan hak & kewajiban seimbang, prinsip NKRI, pelanggaran di sekolah, & pendidikan', level: 'C1–C3' },
            { range: '16 – 40', topic: 'Kemerdekaan Berpendapat & Keterbukaan Informasi Publik', indicator: 'Makna & jaminan berpendapat, lembaga hukum, kasus pelanggaran, UU KIP, cara & demonstrasi', level: 'C1–C3' },
            { range: '41 – 45 (Uraian)', topic: 'Uraian Analisis & Sikap Kewarganegaraan', indicator: 'Dampak pengabaian Pancasila, hubungan UUD 1945, hak-kewajiban, pendidikan, & berpendapat taat hukum', level: 'C2–C4' }
        ],

        questions: [
            // --- PILIHAN GANDA (1 - 40) ---
            {
                id: 1,
                type: 'pg',
                level: 'C1',
                topic: 'Semangat Pancasila dalam Kehidupan Bernegara',
                question: 'Semangat komitmen para pendiri negara (the founding fathers) saat merumuskan dan menetapkan Pancasila sebagai Dasar Negara tercermin dalam sikap...',
                options: [
                    'A. Mengutamakan kepentingan persatuan bangsa dan negara di atas kepentingan pribadi maupun golongan',
                    'B. Memaksakan kehendak kelompok mayoritas tanpa musyawarah',
                    'C. Mengabaikan perbedaan latar belakang suku dan agama',
                    'D. Menunda kemerdekaan demi kepentingan golongan tertentu'
                ],
                answer: 0,
                explanation: 'Para pendiri negara menunjukkan jiwa besar, toleransi, dan semangat persatuan dengan mengedepankan kepentingan bersama saat merumuskan Pancasila.'
            },
            {
                id: 2,
                type: 'pg',
                level: 'C2',
                topic: 'Semangat Pancasila dalam Kehidupan Bernegara',
                question: 'Dalam kedudukannya sebagai Dasar Negara, Pancasila berfungsi sebagai...',
                options: [
                    'A. Sumber dari segala sumber hukum dan dasar untuk mengatur penyelenggaraan ketatanegaraan Indonesia',
                    'B. Pedoman berpakaian seragam seluruh warga negara',
                    'C. Aturan internal pengurus partai politik saja',
                    'D. Dokumen sejarah yang tidak lagi berlaku di era modern'
                ],
                answer: 0,
                explanation: 'Pancasila sebagai Dasar Negara menjadi landasan filosofis, yuridis, dan acuan utama dalam penyelenggaraan pemerintahan serta pembentukan peraturan perundang-undangan.'
            },
            {
                id: 3,
                type: 'pg',
                level: 'C1',
                topic: 'Semangat Pancasila dalam Kehidupan Bernegara',
                question: 'Pancasila disebut sebagai pandangan hidup bangsa karena nilai-nilainya digali dari...',
                options: [
                    'A. Kristalisasi nilai budaya, adat istiadat, dan religiusitas masyarakat Indonesia sendiri',
                    'B. Ideologi negara asing yang diadopsi secara utuh tanpa penyesuaian',
                    'C. Keputusan sepihak pemerintahan kolonial',
                    'D. Kesepakatan perdagangan internasional'
                ],
                answer: 0,
                explanation: 'Pancasila merupakan pandangan hidup yang bersumber dari kepribadian, budaya, dan nilai luhur bangsa Indonesia sendiri.'
            },
            {
                id: 4,
                type: 'pg',
                level: 'C2',
                topic: 'Semangat Pancasila dalam Kehidupan Bernegara',
                question: 'Sebagai ideologi negara, Pancasila bersifat terbuka artinya mampu...',
                options: [
                    'A. Berinteraksi dan menyesuaikan diri dengan dinamika zaman tanpa kehilangan nilai-nilai dasarnya',
                    'B. Mengubah seluruh sila dan maknanya setiap kali berganti pemerintahan',
                    'C. Menerima semua paham asing meskipun bertentangan dengan jati diri bangsa',
                    'D. Menutup diri dari kemajuan ilmu pengetahuan dan teknologi'
                ],
                answer: 0,
                explanation: 'Ideologi terbuka tetap mempertahankan nilai dasarnya (ketuhanan, kemanusiaan, persatuan, kerakyatan, keadilan) sambil responsif terhadap perkembangan zaman.'
            },
            {
                id: 5,
                type: 'pg',
                level: 'C3',
                topic: 'Hubungan Pancasila dengan UUD NRI Tahun 1945',
                question: 'Perilaku siswa di lingkungan sekolah yang sesuai dengan nilai-nilai Pancasila dalam kehidupan sehari-hari tampak pada tindakan...',
                options: [
                    'A. Menghormati guru dan teman berbeda keyakinan serta menyelesaikan masalah kelas melalui musyawarah',
                    'B. Memilih teman bergaul hanya yang berasal dari satu daerah saja',
                    'C. Menyontek saat ulangan demi nilai tinggi',
                    'D. Mengabaikan piket kebersihan karena merasa sudah membayar uang sekolah'
                ],
                answer: 0,
                explanation: 'Sikap toleransi beragama dan musyawarah mufakat merupakan wujud nyata pengamalan nilai sila pertama, kedua, dan keempat Pancasila.'
            },
            {
                id: 6,
                type: 'pg',
                level: 'C1',
                topic: 'Hubungan Pancasila dengan UUD NRI Tahun 1945',
                question: 'Dalam tata urutan peraturan perundang-undangan di Indonesia, Pembukaan UUD NRI Tahun 1945 memuat pokok-pokok pikiran yang merupakan penjabaran dari...',
                options: [
                    'A. Sila-sila Pancasila',
                    'B. Peraturan daerah kabupaten/kota',
                    'C. Tata tertib sekolah',
                    'D. Anggaran dasar organisasi kemasyarakatan'
                ],
                answer: 0,
                explanation: 'Empat pokok pikiran dalam Pembukaan UUD NRI Tahun 1945 merupakan penjabaran langsung dari nilai-nilai yang terkandung dalam Pancasila.'
            },
            {
                id: 7,
                type: 'pg',
                level: 'C2',
                topic: 'Hubungan Pancasila dengan Bhinneka Tunggal Ika',
                question: 'Hubungan antara Pancasila dan UUD NRI Tahun 1945 dapat dipahami bahwa Pancasila merupakan pokok kaidah negara yang fundamental, sedangkan UUD NRI Tahun 1945...',
                options: [
                    'A. Menjabarkan nilai-nilai dasar Pancasila ke dalam aturan konstitusional dan pasal-pasal hukum dasar',
                    'B. Berkedudukan lebih tinggi daripada nilai dasar Pancasila',
                    'C. Hanya mengatur hak dan kewajiban presiden saja',
                    'D. Tidak memiliki keterkaitan dengan nilai-nilai Pancasila'
                ],
                answer: 0,
                explanation: 'UUD NRI Tahun 1945 merupakan konstitusi tertulis yang menguraikan dan menjabarkan pokok kaidah fundamental Pancasila dalam sistem ketatanegaraan.'
            },
            {
                id: 8,
                type: 'pg',
                level: 'C2',
                topic: 'Hubungan Pancasila dengan Bhinneka Tunggal Ika',
                question: 'Semboyan Bhinneka Tunggal Ika memiliki hubungan erat dengan Pancasila terutama dalam memperkuat...',
                options: [
                    'A. Persatuan Indonesia di tengah keberagaman suku, agama, ras, dan antargolongan',
                    'B. Keseragaman budaya secara paksa di seluruh daerah',
                    'C. Sikap eksklusif antarkelompok masyarakat',
                    'D. Persaingan tidak sehat antardaerah'
                ],
                answer: 0,
                explanation: 'Bhinneka Tunggal Ika menumbuhkan kesadaran bahwa perbedaan adalah kekayaan yang harus dipersatukan dalam bingkai NKRI berdasarkan Pancasila.'
            },
            {
                id: 9,
                type: 'pg',
                level: 'C1',
                topic: 'Hak dan Kewajiban',
                question: 'Pengertian kewajiban asasi atau kewajiban warga negara yang paling tepat adalah...',
                options: [
                    'A. Sesuatu yang wajib dilaksanakan oleh setiap individu/warga negara dengan penuh tanggung jawab',
                    'B. Sesuatu yang boleh dilakukan atau diabaikan sesuka hati tanpa konsekuensi',
                    'C. Tuntutan yang hanya berlaku bagi aparat penegak hukum',
                    'D. Hak istimewa yang hanya dimiliki pejabat negara'
                ],
                answer: 0,
                explanation: 'Kewajiban adalah beban atau tugas yang harus dijalankan secara sadar dan bertanggung jawab agar hak orang lain maupun hak sendiri dapat terpenuhi.'
            },
            {
                id: 10,
                type: 'pg',
                level: 'C1',
                topic: 'Pelaksanaan Hak dan Kewajiban WN secara Seimbang',
                question: 'Prinsip utama dalam pelaksanaan hak dan kewajiban warga negara Indonesia adalah...',
                options: [
                    'A. Dilaksanakan secara selaras, serasi, dan seimbang dengan menghormati hak orang lain',
                    'B. Menuntut hak sebesar-besarnya sambil mengabaikan kewajiban',
                    'C. Melaksanakan kewajiban hanya ketika diawasi petugas',
                    'D. Mendahulukan hak pribadi di atas kepentingan umum'
                ],
                answer: 0,
                explanation: 'Keseimbangan antara hak dan kewajiban mencegah terjadinya pelanggaran hak maupun pengingkaran kewajiban dalam kehidupan bersama.'
            },
            {
                id: 11,
                type: 'pg',
                level: 'C1',
                topic: 'Hak dan Kewajiban Warga Negara dalam UUD NRI Tahun 1945',
                question: 'Hak setiap warga negara untuk mendapatkan pendidikan diatur dalam UUD NRI Tahun 1945 pada...',
                options: [
                    'A. Pasal 31 ayat (1)',
                    'B. Pasal 27 ayat (1)',
                    'C. Pasal 29 ayat (2)',
                    'D. Pasal 34 ayat (1)'
                ],
                answer: 0,
                explanation: 'Pasal 31 ayat (1) UUD NRI Tahun 1945 menegaskan bahwa setiap warga negara berhak mendapat pendidikan.'
            },
            {
                id: 12,
                type: 'pg',
                level: 'C1',
                topic: 'Hak dan Kewajiban Warga Negara dalam UUD NRI Tahun 1945',
                question: 'Persamaan kedudukan warga negara di dalam hukum dan pemerintahan diatur dalam UUD NRI Tahun 1945...',
                options: [
                    'A. Pasal 27 ayat (1)',
                    'B. Pasal 28A',
                    'C. Pasal 30 ayat (1)',
                    'D. Pasal 33 ayat (3)'
                ],
                answer: 0,
                explanation: 'Pasal 27 ayat (1) UUD NRI Tahun 1945 menyatakan bahwa segala warga negara bersamaan kedudukannya di dalam hukum dan pemerintahan dan wajib menjunjung hukum dan pemerintahan itu dengan tidak ada kecualinya.'
            },
            {
                id: 13,
                type: 'pg',
                level: 'C2',
                topic: 'Tantangan Pemenuhan Hak dan Kewajiban Warga Negara',
                question: 'Salah satu tantangan dalam pemenuhan hak dan kewajiban warga negara di era modern adalah...',
                options: [
                    'A. Masih adanya sikap egoisme, kurangnya kesadaran hukum, dan ketimpangan akses layanan publik',
                    'B. Terwujudnya ketertiban umum secara sempurna di semua wilayah',
                    'C. Tingginya kepatuhan warga terhadap seluruh aturan lalu lintas',
                    'D. Meratanya fasilitas pendidikan berkualitas tanpa kendala geografis'
                ],
                answer: 0,
                explanation: 'Sikap individualistis/egoisme, rendahnya kesadaran hukum, serta kesenjangan sosial-ekonomi menjadi tantangan nyata dalam pemenuhan hak dan kewajiban.'
            },
            {
                id: 14,
                type: 'pg',
                level: 'C3',
                topic: 'Upaya Pemenuhan Hak dan Kewajiban Warga Negara Indonesia',
                question: 'Upaya pemerintah dalam memenuhi hak warga negara di bidang pendidikan antara lain diwujudkan melalui...',
                options: [
                    'A. Program wajib belajar, bantuan operasional sekolah, dan pemerataan sarana prasarana pendidikan',
                    'B. Pembatasan akses sekolah hanya bagi wilayah perkotaan saja',
                    'C. Penghapusan kegiatan literasi di sekolah',
                    'D. Menaikkan biaya pendidikan setinggi-tingginya tanpa subsidi'
                ],
                answer: 0,
                explanation: 'Pemerintah berupaya memenuhi hak pendidikan melalui dukungan pembiayaan, program wajib belajar, dan pembangunan fasilitas belajar.'
            },
            {
                id: 15,
                type: 'pg',
                level: 'C3',
                topic: 'Perilaku yang Mencerminkan Pelanggaran Hak dan Kewajiban di Sekolah',
                question: 'Contoh perilaku di lingkungan sekolah yang mencerminkan pelanggaran hak sekaligus pengingkaran kewajiban adalah...',
                options: [
                    'A. Membuat gaduh saat guru menerangkan sehingga mengganggu hak teman lain untuk belajar tenang',
                    'B. Mengumpulkan tugas tepat waktu sesuai kesepakatan kelas',
                    'C. Mengembalikan buku pinjaman perpustakaan sesuai jadwal',
                    'D. Mengajukan pertanyaan sopan saat sesi diskusi'
                ],
                answer: 0,
                explanation: 'Membuat kegaduhan saat pembelajaran melanggar kewajiban menjaga ketertiban kelas dan merugikan hak siswa lain untuk memperoleh pembelajaran yang kondusif.'
            },
            {
                id: 16,
                type: 'pg',
                level: 'C2',
                topic: 'Pengertian Kemerdekaan Berpendapat Warga Negara',
                question: 'Kemerdekaan menyampaikan pendapat di muka umum adalah hak setiap warga negara untuk menyampaikan pikiran dengan lisan, tulisan, dan sebagainya secara bebas dan bertanggung jawab sesuai dengan...',
                options: [
                    'A. Ketentuan peraturan perundang-undangan yang berlaku',
                    'B. Keinginan pribadi tanpa mengindahkan aturan hukum',
                    'C. Cara yang merugikan ketertiban umum',
                    'D. Kebencian terhadap kelompok lain'
                ],
                answer: 0,
                explanation: 'Kebebasan berpendapat dalam negara hukum selalu disertai tanggung jawab serta tunduk pada koridor peraturan perundang-undangan.'
            },
            {
                id: 17,
                type: 'pg',
                level: 'C3',
                topic: 'Arti Penting Hak dan Kewajiban Warga Negara dalam UUD NRI Tahun 1945',
                question: 'Memahami arti penting hak dan kewajiban dalam UUD NRI Tahun 1945 membantu warga negara untuk...',
                options: [
                    'A. Mengetahui batas kebebasan diri sendiri agar tidak melanggar hak orang lain',
                    'B. Menuntut hak tanpa perlu menaati aturan negara',
                    'C. Memaksakan pendapat kepada seluruh anggota masyarakat',
                    'D. Mengabaikan tanggung jawab sosial'
                ],
                answer: 0,
                explanation: 'Pemahaman konstitusional menumbuhkan kesadaran bahwa kebebasan seseorang dibatasi oleh hak asasi orang lain dan ketertiban bersama.'
            },
            {
                id: 18,
                type: 'pg',
                level: 'C2',
                topic: 'Makna Kemerdekaan Berpendapat Warga Negara',
                question: 'Makna kemerdekaan berpendapat dalam kehidupan berdemokrasi adalah...',
                options: [
                    'A. Sarana menyalurkan aspirasi, gagasan, dan kritik konstruktif secara santun dan damai',
                    'B. Kebebasan menyebarkan berita bohong dan fitnah',
                    'C. Hak melakukan tindakan anarkis saat berbeda pandangan',
                    'D. Alasan untuk merendahkan martabat orang lain'
                ],
                answer: 0,
                explanation: 'Dalam demokrasi, kemerdekaan berpendapat menjadi wadah penyampaian aspirasi dan kritik yang membangun secara damai dan tertib.'
            },
            {
                id: 19,
                type: 'pg',
                level: 'C2',
                topic: 'Sikap Pelaksanaan Hak dan Kewajiban Siswa di Sekolah',
                question: 'Sikap siswa yang mencerminkan pelaksanaan hak dan kewajiban secara seimbang di sekolah adalah...',
                options: [
                    'A. Aktif berpendapat saat rapat OSIS sambil menghargai pendapat anggota lain dan melaksanakan hasil keputusan',
                    'B. Menuntut fasilitas olahraga lengkap tetapi merusak peralatan yang ada',
                    'C. Meminta hak dispensasi tanpa menyelesaikan tanggung jawab tugas sekolah',
                    'D. Menolak mendengarkan penjelasan teman saat kerja kelompok'
                ],
                answer: 0,
                explanation: 'Mengemukakan pendapat dengan santun, menghargai masukan orang lain, dan menjalankan kesepakatan bersama merupakan wujud sikap demokratis dan bertanggung jawab.'
            },
            {
                id: 20,
                type: 'pg',
                level: 'C1',
                topic: 'Jaminan Kemerdekaan Berpendapat di Indonesia',
                question: 'Kemerdekaan berserikat dan berkumpul, mengeluarkan pikiran dengan lisan dan tulisan dijamin dalam UUD NRI Tahun 1945 pada...',
                options: [
                    'A. Pasal 28 dan Pasal 28E ayat (3)',
                    'B. Pasal 1 ayat (1)',
                    'C. Pasal 18 ayat (1)',
                    'D. Pasal 36A'
                ],
                answer: 0,
                explanation: 'Pasal 28 dan Pasal 28E ayat (3) UUD NRI Tahun 1945 menjamin hak setiap orang atas kebebasan berserikat, berkumpul, dan mengeluarkan pendapat.'
            },
            {
                id: 21,
                type: 'pg',
                level: 'C1',
                topic: 'Upaya Menghormati Hak dan Kewajiban Warga Negara',
                question: 'Salah satu upaya menghormati hak dan kewajiban warga negara dalam kehidupan sehari-hari adalah...',
                options: [
                    'A. Membayar pajak tepat waktu dan menjaga fasilitas umum agar dapat dimanfaatkan bersama',
                    'B. Mencoret-coret fasilitas halte atau taman kota',
                    'C. Menyerobot antrean pelayanan publik',
                    'D. Membuang sampah ke saluran air umum'
                ],
                answer: 0,
                explanation: 'Menunaikan kewajiban seperti membayar pajak dan merawat fasilitas umum mendukung terpenuhinya hak seluruh warga negara.'
            },
            {
                id: 22,
                type: 'pg',
                level: 'C2',
                topic: 'Tantangan Pemenuhan Hak dan Kewajiban Warga Negara',
                question: 'Mengapa penyalahgunaan media sosial sering menjadi tantangan dalam pemenuhan hak berekspresi di masyarakat?',
                options: [
                    'A. Karena masih ada pengguna yang menyebarkan hoaks, ujaran kebencian, atau melanggar privasi orang lain',
                    'B. Karena media sosial tidak pernah digunakan untuk berbagi informasi positif',
                    'C. Karena semua orang selalu mengecek kebenaran berita sebelum mengunggah',
                    'D. Karena aturan hukum tidak berlaku di ruang digital'
                ],
                answer: 0,
                explanation: 'Kebebasan berekspresi di ruang digital harus diimbangi etika dan literasi informasi agar tidak merugikan hak maupun kehormatan pihak lain.'
            },
            {
                id: 23,
                type: 'pg',
                level: 'C3',
                topic: 'Tantangan Pemenuhan Hak dan Kewajiban Warga Negara',
                question: 'Jika di lingkungan sekitar terjadi konflik kecil akibat kesalahpahaman antarwarga, tindakan yang tepat untuk menjaga pemenuhan hak bersama adalah...',
                options: [
                    'A. Menyelesaikan persoalan melalui dialog dan musyawarah secara kekeluargaan',
                    'B. Menyebarkan isu yang memperkeruh suasana',
                    'C. Melakukan aksi main hakim sendiri',
                    'D. Memblokir akses jalan lingkungan secara sepihak'
                ],
                answer: 0,
                explanation: 'Musyawarah dan dialog damai menjaga ketertiban sosial sekaligus melindungi hak setiap warga untuk hidup aman.'
            },
            {
                id: 24,
                type: 'pg',
                level: 'C2',
                topic: 'Lembaga Penegak Hukum di Indonesia',
                question: 'Lembaga penegak hukum di Indonesia yang berperan dalam melakukan penyidikan dan penangkapan terhadap tindak pidana sesuai kewenangannya adalah...',
                options: [
                    'A. Kepolisian Negara Republik Indonesia (Polri)',
                    'B. Komisi Pemilihan Umum (KPU)',
                    'C. Badan Pemeriksa Keuangan (BPK)',
                    'D. Dewan Perwakilan Daerah (DPD)'
                ],
                answer: 0,
                explanation: 'Kepolisian berperan menjaga keamanan dan ketertiban masyarakat serta melakukan penyelidikan dan penyidikan tindak pidana.'
            },
            {
                id: 25,
                type: 'pg',
                level: 'C3',
                topic: 'Lembaga Penegak Hukum di Indonesia',
                question: 'Peran lembaga penegak hukum dalam melindungi hak-hak warga negara diwujudkan dengan cara...',
                options: [
                    'A. Menegakkan aturan hukum secara adil, transparan, dan tidak memihak tanpa memandang status sosial',
                    'B. Memberikan perlakuan istimewa kepada pelanggar hukum yang memiliki jabatan',
                    'C. Mengabaikan laporan pengaduan masyarakat',
                    'D. Menjatuhkan sanksi di luar ketentuan hukum yang berlaku'
                ],
                answer: 0,
                explanation: 'Penegakan hukum yang adil dan objektif memberikan kepastian hukum serta melindungi hak setiap warga negara.'
            },
            {
                id: 26,
                type: 'pg',
                level: 'C2',
                topic: 'Contoh Kasus Pelanggaran Hak dan Kewajiban Warga Negara',
                question: 'Contoh kasus pengingkaran kewajiban warga negara yang berdampak pada terganggunya hak orang lain adalah...',
                options: [
                    'A. Tidak membayar pajak padahal pajak merupakan sumber pembiayaan pembangunan dan layanan publik',
                    'B. Mengikuti pemilihan umum sesuai prosedur',
                    'C. Melaksanakan kerja bakti membersihkan lingkungan',
                    'D. Mematuhi rambu lalu lintas di jalan raya'
                ],
                answer: 0,
                explanation: 'Mengabaikan kewajiban membayar pajak mengurangi kemampuan negara dalam menyediakan fasilitas dan layanan publik bagi warga negara.'
            },
            {
                id: 27,
                type: 'pg',
                level: 'C2',
                topic: 'Contoh Kasus Pelanggaran Hak dan Kewajiban Warga Negara',
                question: 'Tindakan perundungan (bullying) terhadap teman sebaya di sekolah merupakan pelanggaran terhadap...',
                options: [
                    'A. Hak asasi dan hak anak untuk mendapatkan rasa aman, nyaman, serta perlakuan yang bermartabat',
                    'B. Kewajiban mengikuti upacara bendera',
                    'C. Hak memilih dalam pemilu nasional',
                    'D. Peraturan tata tertib lalu lintas'
                ],
                answer: 0,
                explanation: 'Setiap peserta didik berhak merasa aman, dihargai, dan bebas dari kekerasan fisik maupun verbal di lingkungan pendidikan.'
            },
            {
                id: 28,
                type: 'pg',
                level: 'C2',
                topic: 'Makna Kemerdekaan Berpendapat Warga Negara',
                question: 'Kemerdekaan berpendapat tidak berarti bebas tanpa batas, melainkan bebas yang diimbangi dengan...',
                options: [
                    'A. Tanggung jawab moral, etika, dan kepatuhan terhadap hukum',
                    'B. Hak menghina dan merendahkan orang lain',
                    'C. Kebebasan merusak fasilitas umum',
                    'D. Sikap tidak peduli terhadap kepentingan orang lain'
                ],
                answer: 0,
                explanation: 'Kebebasan dalam negara demokratis selalu berjalan seiring dengan tanggung jawab dan penghormatan terhadap hak pihak lain.'
            },
            {
                id: 29,
                type: 'pg',
                level: 'C2',
                topic: 'Bentuk-Bentuk Penyampaian Pendapat di Era Keterbukaan Informasi',
                question: 'Salah satu bentuk penyampaian pendapat di era keterbukaan informasi yang dilakukan secara tertulis adalah...',
                options: [
                    'A. Menulis artikel opini, surat pembaca, atau petisi yang santun dan berdasar fakta',
                    'B. Melakukan orasi di depan umum',
                    'C. Berdiskusi langsung dalam rapat kelas',
                    'D. Menyampaikan sambutan lisan'
                ],
                answer: 0,
                explanation: 'Penyampaian pendapat tertulis dapat dilakukan melalui artikel, surat pembaca, makalah, atau petisi yang argumentatif dan sopan.'
            },
            {
                id: 30,
                type: 'pg',
                level: 'C1',
                topic: 'Keterbukaan Informasi Publik yang Diatur dalam Undang-Undang',
                question: 'Keterbukaan informasi publik di Indonesia diatur secara khusus dalam...',
                options: [
                    'A. Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik',
                    'B. Undang-Undang tentang Lalu Lintas dan Angkutan Jalan',
                    'C. Undang-Undang tentang Perkawinan',
                    'D. Peraturan Tata Tertib Desa'
                ],
                answer: 0,
                explanation: 'UU No. 14 Tahun 2008 mengatur hak masyarakat untuk memperoleh informasi publik dari badan publik serta kewajiban badan publik dalam menyediakan informasi.'
            },
            {
                id: 31,
                type: 'pg',
                level: 'C1',
                topic: 'Jaminan Hak Kebebasan Berekspresi Sesuai Peraturan',
                question: 'Selain UUD NRI Tahun 1945, penyampaian pendapat di muka umum juga diatur dalam peraturan perundang-undangan seperti...',
                options: [
                    'A. Undang-Undang Nomor 9 Tahun 1998 tentang Kemerdekaan Menyampaikan Pendapat di Muka Umum',
                    'B. Kitab Undang-Undang Hukum Dagang',
                    'C. Peraturan Menteri Keuangan tentang Bea Cukai',
                    'D. Undang-Undang tentang Kepailitan'
                ],
                answer: 0,
                explanation: 'UU No. 9 Tahun 1998 mengatur tata cara, hak, kewajiban, serta larangan dalam menyampaikan pendapat di muka umum.'
            },
            {
                id: 32,
                type: 'pg',
                level: 'C2',
                topic: 'Bentuk-Bentuk Penyampaian Pendapat di Era Keterbukaan Informasi',
                question: 'Di era digital dan keterbukaan informasi, forum diskusi daring, majalah dinding sekolah, dan media resmi merupakan sarana untuk...',
                options: [
                    'A. Menyampaikan gagasan dan informasi secara luas, cepat, dan terbuka',
                    'B. Menyembunyikan informasi publik dari masyarakat',
                    'C. Memaksakan satu pendapat saja tanpa ruang tanggapan',
                    'D. Menghindari diskusi terbuka'
                ],
                answer: 0,
                explanation: 'Keterbukaan informasi memudahkan pertukaran gagasan, aspirasi, dan data secara transparan.'
            },
            {
                id: 33,
                type: 'pg',
                level: 'C1',
                topic: 'Cara Menyampaikan Pendapat di Muka Umum',
                question: 'Menurut ketentuan penyampaian pendapat di muka umum, bentuk penyampaian pendapat dapat berupa...',
                options: [
                    'A. Unjuk rasa/demonstrasi, pawai, rapat umum, dan mimbar bebas',
                    'B. Penyebaran selebaran fitnah dan provokasi',
                    'C. Pemblokiran jalan raya tanpa pemberitahuan dan izin ketertiban',
                    'D. Tindakan perusakan bangunan'
                ],
                answer: 0,
                explanation: 'Bentuk penyampaian pendapat di muka umum meliputi unjuk rasa/demonstrasi, pawai, rapat umum, dan mimbar bebas yang dilakukan secara damai.'
            },
            {
                id: 34,
                type: 'pg',
                level: 'C3',
                topic: 'Cara Menyampaikan Pendapat di Muka Umum',
                question: 'Agar penyampaian pendapat dalam rapat kelas atau diskusi kelompok berjalan efektif dan demokratis, langkah yang sebaiknya dilakukan adalah...',
                options: [
                    'A. Mengangkat tangan atau meminta izin giliran bicara, menyampaikan alasan yang jelas, serta mendengarkan tanggapan orang lain',
                    'B. Memotong pembicaraan teman dengan suara keras',
                    'C. Menolak semua usulan tanpa mendengarkan alasannya',
                    'D. Meninggalkan forum saat pendapatnya belum disetujui'
                ],
                answer: 0,
                explanation: 'Menghargai giliran bicara, berargumen logis, dan menyimak pendapat lain membangun iklim diskusi yang sehat.'
            },
            {
                id: 35,
                type: 'pg',
                level: 'C2',
                topic: 'Keterbukaan Publik',
                question: 'Tujuan utama keterbukaan informasi publik bagi kehidupan bernegara adalah...',
                options: [
                    'A. Mendorong transparansi, akuntabilitas, dan partisipasi aktif masyarakat dalam penyelenggaraan pemerintahan',
                    'B. Memudahkan penyebaran rahasia negara yang membahayakan keamanan',
                    'C. Mengurangi peran serta masyarakat dalam mengawasi kebijakan publik',
                    'D. Membuat keputusan publik secara tertutup'
                ],
                answer: 0,
                explanation: 'Keterbukaan informasi publik memperkuat transparansi, pertanggungjawaban badan publik, dan partisipasi warga negara.'
            },
            {
                id: 36,
                type: 'pg',
                level: 'C3',
                topic: 'Keterbukaan Publik',
                question: 'Ketika membaca informasi di internet mengenai kebijakan publik atau berita lingkungan, sikap warga negara yang bijak adalah...',
                options: [
                    'A. Memverifikasi kebenaran informasi dari sumber resmi sebelum mempercayai atau menyebarkannya',
                    'B. Langsung mempercayai judul sensasional tanpa membaca isinya',
                    'C. Menyebarkan ulang informasi yang belum jelas kebenarannya',
                    'D. Mencampuradukkan dugaan pribadi dengan data resmi'
                ],
                answer: 0,
                explanation: 'Verifikasi informasi dari sumber terpercaya mencegah penyebaran hoaks dan membantu masyarakat mengambil sikap secara objektif.'
            },
            {
                id: 37,
                type: 'pg',
                level: 'C3',
                topic: 'Praktik Mengemukakan Pendapat Secara Lisan dan Tulisan',
                question: 'Saat menyampaikan pendapat secara lisan di depan kelas, aspek yang perlu diperhatikan agar pesan mudah dipahami adalah...',
                options: [
                    'A. Menggunakan bahasa Indonesia yang santun, suara jelas, runtut, dan tidak menyinggung perasaan',
                    'B. Menggunakan kata-kata kasar agar dianggap tegas',
                    'C. Berbicara berbelit-belit tanpa inti pembahasan',
                    'D. Mengabaikan kontak mata dan etika berbicara'
                ],
                answer: 0,
                explanation: 'Penyampaian lisan yang santun, jelas, dan sistematis membuat gagasan lebih mudah diterima oleh pendengar.'
            },
            {
                id: 38,
                type: 'pg',
                level: 'C1',
                topic: 'Praktik Mengemukakan Pendapat Secara Lisan dan Tulisan',
                question: 'Salah satu kelebihan menyampaikan pendapat secara tertulis adalah...',
                options: [
                    'A. Gagasan dapat disusun lebih terstruktur, ditinjau ulang sebelum dikirim, dan menjadi catatan yang terdokumentasi',
                    'B. Tidak memerlukan ketelitian ejaan maupun kejelasan kalimat',
                    'C. Selalu langsung mendapat jawaban spontan detik itu juga',
                    'D. Tidak dapat dibaca ulang oleh pihak lain'
                ],
                answer: 0,
                explanation: 'Tulisan memungkinkan penulis merancang argumen secara matang, mengoreksi susunan kalimat, serta menyimpannya sebagai dokumen.'
            },
            {
                id: 39,
                type: 'pg',
                level: 'C1',
                topic: 'Sikap Menyampaikan Pendapat di Muka Umum Secara Tertulis',
                question: 'Sikap yang tepat saat menyampaikan pendapat di muka umum secara tertulis (misalnya melalui surat atau artikel) adalah...',
                options: [
                    'A. Menyajikan fakta atau data pendukung, bersikap objektif, dan menggunakan bahasa yang sopan',
                    'B. Menggunakan ancaman atau kata-kata provokatif',
                    'C. Menyembunyikan identitas palsu untuk menyerang pribadi tertentu',
                    'D. Menyalin informasi tanpa memeriksa kebenarannya'
                ],
                answer: 0,
                explanation: 'Pendapat tertulis yang objektif, santun, dan berbasis data lebih meyakinkan serta mencerminkan kedewasaan berpikir.'
            },
            {
                id: 40,
                type: 'pg',
                level: 'C3',
                topic: 'Demonstrasi yang Dilarang',
                question: 'Dalam penyampaian pendapat di muka umum, aksi demonstrasi yang dilarang dan melanggar hukum adalah aksi yang...',
                options: [
                    'A. Disertai tindakan anarkis, perusakan fasilitas, membawa senjata tajam/berbahaya, atau melanggar ketertiban umum',
                    'B. Dilakukan secara damai dan tertib sesuai aturan',
                    'C. Menyampaikan aspirasi dengan spanduk yang sopan',
                    'D. Menjaga kebersihan lokasi kegiatan setelah selesai'
                ],
                answer: 0,
                explanation: 'Penyampaian pendapat dilarang disertai kekerasan, perusakan, ancaman, atau pelanggaran hukum yang mengganggu keamanan dan hak orang lain.'
            },

            // --- SOAL URAIAN / ESAI (41 - 45) ---
            {
                id: 41,
                type: 'essay',
                level: 'C4',
                topic: 'Semangat Pancasila dalam Kehidupan Bernegara',
                question: 'Analisislah dampak negatif yang dapat timbul apabila nilai-nilai Pancasila tidak diterapkan dalam kehidupan bermasyarakat, berbangsa, dan bernegara!',
                rubrik: 'Skor Max 20: Menguraikan dampak negatif seperti melemahnya persatuan dan toleransi, meningkatnya konflik/intoleransi, menurunnya kepatuhan hukum, serta lunturnya rasa keadilan sosial.'
            },
            {
                id: 42,
                type: 'essay',
                level: 'C2',
                topic: 'Hubungan Pancasila dengan UUD NRI Tahun 1945',
                question: 'Jelaskan kedudukan dan hubungan antara Pancasila sebagai pokok kaidah negara yang fundamental dengan UUD NRI Tahun 1945, serta berikan 1 contoh penjabarannya dalam pasal UUD NRI Tahun 1945!',
                rubrik: 'Skor Max 20: Menjelaskan Pancasila sebagai dasar/pokok kaidah fundamental dan UUD NRI Tahun 1945 sebagai penjabaran konstitusionalnya, disertai contoh pasal yang tepat (misalnya Pasal 29 ayat 2 atau Pasal 31 ayat 1).'
            },
            {
                id: 43,
                type: 'essay',
                level: 'C3',
                topic: 'Pelaksanaan Hak dan Kewajiban WN secara Seimbang',
                question: 'Berikan 2 contoh perilaku nyata yang mencerminkan pelaksanaan hak dan kewajiban secara seimbang di lingkungan sekolah maupun masyarakat, dan jelaskan mengapa keseimbangan tersebut penting!',
                rubrik: 'Skor Max 20: Memberikan contoh seimbang (seperti belajar dan mematuhi tata tertib di sekolah; menikmati fasilitas umum dan menjaga kebersihan/membayar pajak di masyarakat) serta menjelaskan pentingnya mencegah pelanggaran hak.'
            },
            {
                id: 44,
                type: 'essay',
                level: 'C4',
                topic: 'Upaya Pemenuhan Hak dan Kewajiban Warga Negara Indonesia',
                question: 'Analisislah tantangan pemenuhan hak warga negara di bidang pendidikan serta rumuskan solusi atau upaya yang dapat dilakukan pemerintah dan masyarakat!',
                rubrik: 'Skor Max 20: Mengidentifikasi tantangan (seperti kesenjangan akses/fasilitas atau putus sekolah) dan merumuskan solusi dari pihak pemerintah (bantuan pendidikan, pemerataan guru/fasilitas) serta masyarakat (dukungan belajar, kepedulian sosial).'
            },
            {
                id: 45,
                type: 'essay',
                level: 'C3',
                topic: 'Cara Menyampaikan Pendapat di Muka Umum',
                question: 'Jelaskan tata cara serta sikap tanggung jawab warga negara dalam menyampaikan pendapat di era keterbukaan informasi agar aspirasi tersampaikan secara efektif dan tidak melanggar hukum!',
                rubrik: 'Skor Max 20: Menjelaskan tata cara (santun, terstruktur, berbasis fakta/data, sesuai aturan) dan sikap tanggung jawab (menghormati orang lain, tidak menyebar hoaks/ujaran kebencian, tidak anarkis, serta patuh pada hukum).'
            }
        ]
    };

    window.PPKN_DATA = PPKN_DATA;

})(window);
