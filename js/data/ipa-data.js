/* ==========================================================================
   Database Soal IPA Kelas 9 — PAS Ganjil 2026/2027
   Berdasarkan Kisi-Kisi Resmi SMP Negeri 3 Mengwi (30 PG + 5 Uraian)
   ========================================================================== */

(function (window) {
    'use strict';

    const IPA_DATA = {
        subjectId: 'ipa',
        subjectName: 'Ilmu Pengetahuan Alam (IPA)',
        semester: 'Ganjil 2026/2027',
        timeLimitMinutes: 90,

        kisiKisi: [
            { range: '1 – 3', topic: 'Sistem Saraf & Gerak Refleks', indicator: 'Struktur neuron, jenis neuron, & impuls gerak refleks', level: 'C1–C3' },
            { range: '4 – 7', topic: 'Alat Indra & Sistem Koordinasi', indicator: 'Mata (miopi), telinga (koklea), & pembanding saraf vs hormon', level: 'C1–C4' },
            { range: '8 – 12', topic: 'Sistem Hormon, Narkotika, & Homeostasis', indicator: 'Kelenjar endokrin, insulin, dampak narkotika, stroke, & termosintesis', level: 'C1–C3' },
            { range: '13 – 17', topic: 'Zat Aditif & Adiktif', indicator: 'Pewarna alami, jenis zat adiktif, & upaya menjaga kesehatan', level: 'C1–C3' },
            { range: '18 – 25', topic: 'Sistem Reproduksi Manusia & Gangguan', indicator: 'Organ reproduksi P/W, siklus menstruasi, HIV, & LH', level: 'C1–C4' },
            { range: '26 – 30', topic: 'Kontrasepsi, Gametogenesis, & Pubertas', indicator: 'Metode kontrasepsi, sifilis, spermatogenesis vs oogenesis, & vasektomi', level: 'C1–C4' },
            { range: '31 – 35 (Uraian)', topic: 'Uraian Pemahaman & Analisis Kasus IPA', indicator: 'Serebelum, perbandingan sistem, zat adiktif, organ reproduksi, & IVF', level: 'C1–C4' }
        ],

        questions: [
            // --- PILIHAN GANDA (1 - 30) ---
            {
                id: 1,
                type: 'pg',
                level: 'C1',
                topic: 'Sistem Saraf (Struktur Neuron)',
                question: 'Perhatikan fungsi bagian sel saraf berikut! Bagian sel saraf yang berfungsi menghantarkan impuls dari badan sel menuju ujung akson serta bagian yang diselubungi oleh lapisan lemak pelindung secara berurutan adalah...',
                options: [
                    'A. Akson (neurit) dan Sel Schwann',
                    'B. Dendrit dan Nodul Ranvier',
                    'C. Badan sel dan Akson',
                    'D. Dendrit dan Sel Schwann'
                ],
                answer: 0,
                explanation: 'Akson (neurit) berfungsi membawa impuls menjauhi badan sel menuju sel saraf lain, sedangkan Sel Schwann membentuk selubung mielin yang melindunginya.'
            },
            {
                id: 2,
                type: 'pg',
                level: 'C2',
                topic: 'Sistem Saraf (Jenis Neuron)',
                question: 'Berikut adalah fungsi dari beberapa jenis sel saraf:\n(1) Mengirim impuls dari reseptor ke sistem saraf pusat.\n(2) Menghubungkan sel saraf sensorik dengan sel saraf motorik.\n(3) Meneruskan impuls dari pusat saraf ke sel otot/organ efektor.\nUrutan sel saraf sensorik, konektor (asosiasi), dan motorik yang tepat adalah...',
                options: [
                    'A. (1), (2), dan (3)',
                    'B. (2), (1), dan (3)',
                    'C. (3), (2), dan (1)',
                    'D. (1), (3), dan (2)'
                ],
                answer: 0,
                explanation: 'Neuron sensorik menghantarkan impuls dari reseptor ke saraf pusat (1), neuron konektor menghubungkan keduanya (2), dan neuron motorik membawa tanggapan ke efektor (3).'
            },
            {
                id: 3,
                type: 'pg',
                level: 'C3',
                topic: 'Sistem Saraf (Gerak Refleks)',
                question: 'Ketika seorang siswa tiba-tiba menghindar saat bola basket melayang cepat ke arah wajahnya, urutan jalan impuls gerak refleks yang terjadi adalah...',
                options: [
                    'A. Reseptor -> Saraf Sensorik -> Sumsum Tulang Belakang -> Saraf Motorik -> Efektor',
                    'B. Reseptor -> Saraf Motorik -> Otak -> Saraf Sensorik -> Efektor',
                    'C. Reseptor -> Saraf Sensorik -> Otak -> Saraf Motorik -> Efektor',
                    'D. Reseptor -> Sumsum Tulang Belakang -> Saraf Sensorik -> Efektor'
                ],
                answer: 0,
                explanation: 'Jalur gerak refleks bypass (tanpa diolah otak terlebih dahulu): Reseptor -> Saraf Sensorik -> Sumsum Tulang Belakang (interneuron) -> Saraf Motorik -> Efektor (otot).'
            },
            {
                id: 4,
                type: 'pg',
                level: 'C2',
                topic: 'Alat Indra (Mata)',
                question: 'Seorang siswa mengalami gangguan penglihatan rabun jauh (miopi) sehingga kesulitan membaca tulisan di papan tulis. Penyebab jatuh bayangan benda dan jenis lensa kacamata bantu yang tepat adalah...',
                options: [
                    'A. Bayangan jatuh di depan retina; dibantu lensa cekung (negatif)',
                    'B. Bayangan jatuh di belakang retina; dibantu lensa cembung (positif)',
                    'C. Bayangan jatuh tepat di retina; dibantu lensa silindris',
                    'D. Bayangan jatuh di depan retina; dibantu lensa cembung (positif)'
                ],
                answer: 0,
                explanation: 'Pada miopi, bola mata terlalu panjang sehingga bayangan jatuh di depan retina. Lensa cekung (divergen/negatif) digunakan untuk memundurkan bayangan ke retina.'
            },
            {
                id: 5,
                type: 'pg',
                level: 'C1',
                topic: 'Alat Indra (Telinga)',
                question: 'Bagian dalam organ telinga yang memiliki bentuk menyerupai rumah siput dan mengandung sel-sel rambut penerima getaran suara untuk diubah menjadi impuls saraf adalah...',
                options: [
                    'A. Koklea',
                    'B. Membran timpani',
                    'C. Saluran eustachius',
                    'D. Gendang telinga'
                ],
                answer: 0,
                explanation: 'Koklea (rumah siput) berisi cairan endolimfa dan organ Corti dengan sel-sel rambut yang mengonversi getaran mekanis menjadi impuls saraf.'
            },
            {
                id: 6,
                type: 'pg',
                level: 'C3',
                topic: 'Sistem Koordinasi (Pusat Saraf)',
                question: 'Saat mengendarai sepeda motor dan tiba-tiba ada kucing menyeberang, pengendara secara refleks mengerem mendadak. Bagian pusat saraf yang mengatur respons refleks cepat tersebut tanpa diolah kesadaran otak besar adalah...',
                options: [
                    'A. Sumsum tulang belakang (Medula Spinalis)',
                    'B. Cerebrum (Otak besar)',
                    'C. Hipotalamus',
                    'D. Otak tengah'
                ],
                answer: 0,
                explanation: 'Sumsum tulang belakang merupakan pusat pengendali gerak refleks cepat tanpa perlu pengolahan dari kesadaran otak besar.'
            },
            {
                id: 7,
                type: 'pg',
                level: 'C4',
                topic: 'Sistem Koordinasi (Saraf & Hormon)',
                question: 'Saat pelari mendengar suara tembakan pistol start, jantungnya berdetak kencang dan ototnya siap berlari. Perbedaan mendasar kecepatan dan mekanisme kerja sistem saraf dan sistem hormon dalam kasus ini adalah...',
                options: [
                    'A. Sistem saraf bekerja sangat cepat via listrik/sinapsis; sistem hormon bekerja lebih lambat melalui pembuluh darah',
                    'B. Sistem hormon bekerja lebih cepat daripada sistem saraf',
                    'C. Sistem saraf disebarkan melalui pembuluh darah; hormon melalui serabut saraf',
                    'D. Kedua sistem memiliki kecepatan dan durasi aksi yang persis sama'
                ],
                answer: 0,
                explanation: 'Sistem saraf mentransmisikan sinyal listrik cepat dengan efek singkat, sedangkan sistem hormon disekresikan ke aliran darah sehingga dampaknya lebih lambat dan tahan lama.'
            },
            {
                id: 8,
                type: 'pg',
                level: 'C2',
                topic: 'Sistem Hormon (Endokrin)',
                question: 'Pada masa pubertas remaja laki-laki, tumbuh jakun, suara membesar, dan dada menjadi bidang. Hormon dan organ penghasil yang bertanggung jawab atas perubahan sekunder tersebut adalah...',
                options: [
                    'A. Hormon Testosteron yang dihasilkan oleh Testis',
                    'B. Hormon Estrogen yang dihasilkan oleh Ovarium',
                    'C. Hormon Progesteron yang dihasilkan oleh Testis',
                    'D. Hormon Insulin yang dihasilkan oleh Pankreas'
                ],
                answer: 0,
                explanation: 'Hormon testosteron diproduksi oleh sel Leydig di testis dan memicu perkembangan ciri kelamin sekunder pada pria.'
            },
            {
                id: 9,
                type: 'pg',
                level: 'C2',
                topic: 'Sistem Saraf & Narkotika',
                question: 'Salah satu dampak negatif yang paling fatal dari penyalahgunaan obat-obatan terlarang (narkotika) terhadap fungsi sistem saraf pusat adalah...',
                options: [
                    'A. Kerusakan reseptor neurotransmiter di otak sehingga menurunkan koordinasi dan kesadaran',
                    'B. Meningkatkan ketajaman penglihatan dan pendengaran secara permanent',
                    'C. Mempercepat pembentukan neuron baru di otak',
                    'D. Memperkuat ketahanan dinding sel saraf'
                ],
                answer: 0,
                explanation: 'Narkotika merusak keseimbangan zat kimia neurotransmiter pada sinapsis otak, mengakibatkan kecanduan, degradasi saraf, dan hilangnya koordinasi.'
            },
            {
                id: 10,
                type: 'pg',
                level: 'C1',
                topic: 'Sistem Hormon (Endokrin)',
                question: 'Organ kelenjar yang mensekresikan hormon insulin untuk menurunkan dan mengontrol kadar glukosa dalam darah adalah...',
                options: [
                    'A. Pankreas',
                    'B. Kelenjar Tiroid',
                    'C. Kelenjar Adrenal',
                    'D. Kelenjar Hipofisis'
                ],
                answer: 0,
                explanation: 'Sel beta pada pulau Langerhans di organ pankreas mensekresikan hormon insulin untuk mengubah glukosa menjadi glikogen.'
            },
            {
                id: 11,
                type: 'pg',
                level: 'C3',
                topic: 'Kelainan Sistem Saraf',
                question: 'Seorang pasien mendadak mengalami kelumpuhan sebagian anggota gerak tubuh akibat tersumbatnya atau pecahnya pembuluh darah yang menyuplai oksigen ke sel-sel otak. Penyakit ini didiagnosis sebagai...',
                options: [
                    'A. Stroke',
                    'B. Meningitis',
                    'C. Parkinson',
                    'D. Epilepsi'
                ],
                answer: 0,
                explanation: 'Stroke terjadi saat pasokan darah ke bagian otak terganggu atau berkurang, sehingga jaringan otak kekurangan oksigen dan nutrisi.'
            },
            {
                id: 12,
                type: 'pg',
                level: 'C2',
                topic: 'Homeostasis Tubuh',
                question: 'Saat berada di bawah terik matahari yang panas, tubuh manusia menjaga stabilitas suhu (homeostasis) melalui mekanisme...',
                options: [
                    'A. Mengeluarkan keringat dan pelebaran pembuluh darah (vasodilatasi)',
                    'B. Menggigil dan penyempitan pembuluh darah (vasokonstriksi)',
                    'C. Menahan buang air kecil dan meningkatkan detak jantung',
                    'D. Menurunkan laju pernapasan dan pembakaran lemak'
                ],
                answer: 0,
                explanation: 'Untuk melepaskan panas berlebih, tubuh mengeluarkan keringat (penguapan mendinginkan kulit) dan melakukan vasodilatasi (aliran darah ke permukaan kulit meningkat).'
            },
            {
                id: 13,
                type: 'pg',
                level: 'C1',
                topic: 'Zat Aditif',
                question: 'Fungsi utama dari penambahan bahan zat aditif pada olahan makanan atau minuman adalah...',
                options: [
                    'A. Meningkatkan cita rasa, memperbaiki mutu tekstur, dan memperpanjang masa simpan',
                    'B. Menggantikan seluruh kandungan nutrisi alami bahan pangan',
                    'C. Menghilangkan kadar air total pada olahan basah',
                    'D. Menjadikan makanan selalu steril dari udara luar'
                ],
                answer: 0,
                explanation: 'Zat aditif ditambahkan sengaja untuk mempercantik warna, menambah rasa, memperbaiki tekstur, atau mengawetkan makanan.'
            },
            {
                id: 14,
                type: 'pg',
                level: 'C1',
                topic: 'Zat Aditif (Pewarna)',
                question: 'Di antara bahan-bahan berikut, bahan yang termasuk contoh pewarna alami aman untuk makanan adalah...',
                options: [
                    'A. Kunyit (kurkumin)',
                    'B. Tartrazin',
                    'C. Rhodamin B',
                    'D. Metanil Yellow'
                ],
                answer: 0,
                explanation: 'Kunyit adalah pewarna alami penjelas warna kuning yang aman diserap tubuh. Tartrazin adalah sintetis, sedangkan Rhodamin B & Metanil Yellow pewarna tekstil berbahaya.'
            },
            {
                id: 15,
                type: 'pg',
                level: 'C2',
                topic: 'Zat Adiktif',
                question: 'Kelompok senyawa yang tergolong ke dalam zat adiktif bukan narkotika yang sering dijumpai sehari-hari adalah...',
                options: [
                    'A. Nikotin (rokok), Alkohol, dan Kafein (kopi/teh)',
                    'B. Morfin, Heroin, dan Ganja',
                    'C. Amfetamin, Ekstasi, dan Sabu-sabu',
                    'D. Formalin, Boraks, dan MSG'
                ],
                answer: 0,
                explanation: 'Nikotin, alkohol, dan kafein merupakan contoh zat adiktif non-narkotika yang menyebabkan ketergantungan jika dikonsumsi berkelanjutan.'
            },
            {
                id: 16,
                type: 'pg',
                level: 'C3',
                topic: 'Dampak Zat Aditif',
                question: 'Saat membeli jajanan sekolah dengan warna yang terlalu mencolok dan berpendar, tindakan pencegahan yang paling tepat untuk menjaga kesehatan adalah...',
                options: [
                    'A. Menghindari jajanan tersebut karena berisiko mengandung pewarna sintetis non-pangan (tekstil)',
                    'B. Membelinya dalam jumlah banyak karena terlihat menarik',
                    'C. Mencampurnya dengan air es agar warnanya memudar',
                    'D. Memakannya hanya saat siang hari'
                ],
                answer: 0,
                explanation: 'Warna mencolok berpendar sering kali mengindikasikan penggunaan pewarna sintetis bahaya (seperti Rhodamin B) yang memicu karsinogenik.'
            },
            {
                id: 17,
                type: 'pg',
                level: 'C3',
                topic: 'Upaya Menjaga Kesehatan',
                question: 'Pola hidup sehat berikut yang efektif menghindarkan diri dari dampak buruk zat aditif sintesis berlebih dan zat adiktif adalah...',
                options: [
                    'A. Mengonsumsi makanan segar buatan rumah, banyak minum air putih, dan tidak merokok',
                    'B. Mengganti air putih dengan minuman kemasan bersoda setiap hari',
                    'C. Memilih makanan kaleng berpengawet tinggi untuk kepraktisan',
                    'D. Mengabaikan label komposisi bahan makanan kemasan'
                ],
                answer: 0,
                explanation: 'Memprioritaskan bahan pangan segar utuh dan menghindari rokok/zat adiktif menjaga metabolisme organ pencernaan serta saraf.'
            },
            {
                id: 18,
                type: 'pg',
                level: 'C1',
                topic: 'Organ Reproduksi Wanita',
                question: 'Saluran yang menghubungkan ovarium dengan rahim (uterus) serta tempat berlangsungnya pembuahan sel telur dinamakan...',
                options: [
                    'A. Tuba Fallopi (Oviduk)',
                    'B. Vagina',
                    'C. Serviks',
                    'D. Vulva'
                ],
                answer: 0,
                explanation: 'Tuba fallopi (oviduk) berbentuk saluran memanjang tempat fertilitas fertilisasi telur oleh sperma berlangsung.'
            },
            {
                id: 19,
                type: 'pg',
                level: 'C2',
                topic: 'Fungsi Organ Reproduksi Wanita',
                question: 'Proses fertilisasi (peleburan inti sel sperma dan sel telur) secara normal terjadi pada bagian organ reproduksi wanita yaitu...',
                options: [
                    'A. Tuba Fallopi (Oviduk)',
                    'B. Uterus (Rahim)',
                    'C. Ovarium',
                    'D. Vagina'
                ],
                answer: 0,
                explanation: 'Fertilisasi terjadi di 1/3 bagian luar saluran tuba fallopi sebelum zigot bergerak menuju rahim.'
            },
            {
                id: 20,
                type: 'pg',
                level: 'C1',
                topic: 'Organ Reproduksi Wanita',
                question: 'Saluran tuba fallopi pada sistem reproduksi wanita berfungsi menghubungkan antara dua organ utama, yaitu...',
                options: [
                    'A. Ovarium dan Uterus (Rahim)',
                    'B. Ovarium dan Vagina',
                    'C. Uterus dan Serviks',
                    'D. Kantong kemih dan Rahim'
                ],
                answer: 0,
                explanation: 'Tuba fallopi membentang dari pangkal ovarium sampai bermuara ke dalam cavum uteri (rahim).'
            },
            {
                id: 21,
                type: 'pg',
                level: 'C2',
                topic: 'Organ Reproduksi Laki-laki',
                question: 'Organ reproduksi pria yang terletak di luar rongga tubuh di dalam kantong skrotum dan berfungsi memproduksi sel sperma serta hormon testosteron adalah...',
                options: [
                    'A. Testis',
                    'B. Epididimis',
                    'C. Vas deferens',
                    'D. Kelenjar prostat'
                ],
                answer: 0,
                explanation: 'Testis mengandung tubulus seminiferus untuk spermatogenesis dan sel Leydig pembuat hormon testosteron.'
            },
            {
                id: 22,
                type: 'pg',
                level: 'C4',
                topic: 'Siklus Menstruasi',
                question: 'Pada siklus menstruasi wanita, peningkatan kadar hormon progesteron secara signifikan pada fase pasca-ovulasi (luteal) berdampak langsung pada kondisi rahim, yaitu...',
                options: [
                    'A. Mempertebal dan memperkaya pembuluh darah dinding rahim (endometrium) untuk persiapan implantasi embrio',
                    'B. Peluruhan dinding endometrium sehingga terjadi pendarahan menstruasi',
                    'C. Mematikan sel telur yang belum dibuahi secara spontan',
                    'D. Menghentikan sekresi lendir serviks secara total'
                ],
                answer: 0,
                explanation: 'Progesteron yang dihasilkan korpus luteum menjaga dan menebalkan dinding rahim agar siap menerima serta memberi nutrisi bagi bakal embrio.'
            },
            {
                id: 23,
                type: 'pg',
                level: 'C2',
                topic: 'Kesehatan Sistem Reproduksi',
                question: 'Tindakan yang tepat untuk menjaga kesehatan dan kebersihan organ reproduksi dalam kehidupan sehari-hari adalah...',
                options: [
                    'A. Mengganti pakaian dalam minimal 2 kali sehari dan mengeringkan organ reproduksi setelah buang air',
                    'B. Menggunakan celana ketat dari bahan sintesis berpori rapat',
                    'C. Jarang mengganti pembalut saat sedang menstruasi',
                    'D. Menggunakan sabun pembersih kewanitaan beraroma kuat secara terus-menerus'
                ],
                answer: 0,
                explanation: 'Menjaga kelembapan ideal dengan mengganti celana dalam bersih dan membilas dengan air bersih mencegah pertumbuhan jamur Candida.'
            },
            {
                id: 24,
                type: 'pg',
                level: 'C2',
                topic: 'Penyakit Sistem Reproduksi',
                question: 'Upaya pencegahan paling efektif untuk menolak penularan virus HIV/AIDS yang menyerang kekebalan tubuh melalui sistem reproduksi adalah...',
                options: [
                    'A. Mengindari hubungan seksual berisiko di luar nikah dan tidak berganti-ganti pasangan',
                    'B. Mencuci organ reproduksi dengan antiseptik konsentrasi tinggi',
                    'C. Mengonsumsi antibiotik setiap hari secara teratur',
                    'D. Melakukan donor darah tanpa uji saring'
                ],
                answer: 0,
                explanation: 'HIV ditularkan melalui cairan tubuh (seks berisiko, jarum suntik bekas). Menghindari kontak seksual bebas merupakan benteng utama.'
            },
            {
                id: 25,
                type: 'pg',
                level: 'C4',
                topic: 'Gangguan Siklus Menstruasi',
                question: 'Jika hasil pemeriksaan laboratorium menunjukkan kadar Luteinizing Hormone (LH) seorang wanita tetap sangat rendah di pertengahan siklus, akibat fisiologis yang terjadi adalah...',
                options: [
                    'A. Kegagalan proses ovulasi (pelepasan sel telur matang dari folikel ovarium)',
                    'B. Terjadinya menstruasi lebih cepat dari jadwal',
                    'C. Pembuahan ganda pada saluran tuba fallopi',
                    'D. Pembentukan dinding rahim tanpa batas'
                ],
                answer: 0,
                explanation: 'Lonjakan hormon LH (LH surge) sangat krusial memicu pecahnya folikel De Graaf untuk melepaskan oosit sekunder (ovulasi).'
            },
            {
                id: 26,
                type: 'pg',
                level: 'C4',
                topic: 'Kontrasepsi & Kesehatan Reproduksi',
                question: 'Pasangan suami istri menginginkan metode kontrasepsi jangka panjang tanpa memengaruhi kadar hormon alami tubuh sang istri. Metode kontrasepsi yang paling tepat dievaluasi adalah...',
                options: [
                    'A. IUD Non-Hormonal (AKDR Tembaga / Copper T)',
                    'B. Pil KB kombinasi harian',
                    'C. Suntik KB 3 bulanan',
                    'D. Implan / Susuk KB'
                ],
                answer: 0,
                explanation: 'IUD tembaga bekerja mekanis melepaskan ion tembaga yang mematikan sperma tanpa mengubah kadar siklus hormon estrogen/progesteron istri.'
            },
            {
                id: 27,
                type: 'pg',
                level: 'C3',
                topic: 'Penyakit Menular Seksual (PMS)',
                question: 'Seorang pasien terdiagnosis menderita penyakit Sifilis (raja singa) dengan gejala luka ruam pada alat kelamin. Bakteri penyebab penyakit infeksi menular seksual tersebut adalah...',
                options: [
                    'A. Treponema pallidum',
                    'B. Neisseria gonorrhoeae',
                    'C. Chlamydia trachomatis',
                    'D. Candida albicans'
                ],
                answer: 0,
                explanation: 'Sifilis disebabkan oleh bakteri spiroset Treponema pallidum. Neisseria gonorrhoeae menyebabkan kencing nanah (Gonore).'
            },
            {
                id: 28,
                type: 'pg',
                level: 'C4',
                topic: 'Gametogenesis',
                question: 'Perbedaan utama antara proses Spermatogenesis dan Oogenesis yang benar adalah...',
                options: [
                    'A. Spermatogenesis menghasilkan 4 sel sperma fungsional; Oogenesis menghasilkan 1 ovum fungsional dan 3 badan polar',
                    'B. Spermatogenesis menghasilkan 1 sel sperma; Oogenesis menghasilkan 4 ovum',
                    'C. Spermatogenesis berlangsung di ovarium; Oogenesis di testis',
                    'D. Spermatogenesis dimulai sejak bayi lahir; Oogenesis dimulai saat pubertas'
                ],
                answer: 0,
                explanation: 'Meiosis spermatogenesis membagi sitoplasma seimbang (4 sel sperma), sedangkan oogenesis membagi sitoplasma tidak seimbang (1 ovum fertil + 3 polosit/badan kutub).'
            },
            {
                id: 29,
                type: 'pg',
                level: 'C1',
                topic: 'Pertumbuhan & Perkembangan',
                question: 'Masa peralihan dari anak-anak menuju dewasa yang ditandai dengan matangnya fungsi organ reproduksi dan perubahan fisik dinamakan masa...',
                options: [
                    'A. Pubertas',
                    'B. Balita',
                    'C. Lansia',
                    'D. Embrional'
                ],
                answer: 0,
                explanation: 'Pubertas ditandai dengan matangnya organ reproduksi primer dan munculnya tanda-tanda seks sekunder.'
            },
            {
                id: 30,
                type: 'pg',
                level: 'C4',
                topic: 'Kontrasepsi Medis (Vasektomi)',
                question: 'Seorang pria menjalani prosedur medis kontrasepsi Vasektomi (pemotongan/pengikatan vas deferens). Kondisi biologis sistem reproduksinya pasca-tindakan adalah...',
                options: [
                    'A. Cairan semen tetap dikeluarkannya saat ejakulasi tetapi tidak lagi mengandung sel sperma',
                    'B. Testis berhenti memproduksi hormon testosteron',
                    'C. Pria tersebut tidak dapat lagi mengalami ereksi',
                    'D. Sperma menumpuk dan merusak saluran prostat'
                ],
                answer: 0,
                explanation: 'Vasektomi memutus saluran penghubung sperma (vas deferens). Cairan semen dari kelenjar prostat/vesikula seminalis tetap keluar tanpa mengandung sperma.'
            },

            // --- SOAL URAIAN / ESAI (31 - 35) ---
            {
                id: 31,
                type: 'essay',
                level: 'C4',
                topic: 'Sistem Saraf (Otak Kecil)',
                question: 'Seorang atlet mengalami benturan keras pada kepala bagian belakang bawah saat bertanding. Pasca-kejadian, atlet tersebut mengalami kesulitan berdiri tegak dan jalannya sempoyongan. Analisis hubungan antara bagian otak yang terganggu dengan gejala koordinasi tersebut!',
                rubrik: 'Skor Max 20: Menjelaskan bagian otak belakang (Otak Kecil / Cerebellum) sebagai pusat keseimbangan dan koordinasi gerakan otot. Kerusakan akibat benturan mengganggu pengolahan koordinasi motorik.'
            },
            {
                id: 32,
                type: 'essay',
                level: 'C2',
                topic: 'Sistem Koordinasi',
                question: 'Jelaskan 3 perbedaan utama cara kerja antara Sistem Saraf dan Sistem Hormon dalam merespons rangsangan pada tubuh manusia!',
                rubrik: 'Skor Max 20: Membandingkan 3 poin utama (Media hantar: impuls listrik vs pembuluh darah; Kecepatan respons: sangat cepat vs lambat/bertahap; Durasi pengaruh: singkat vs jangka panjang).'
            },
            {
                id: 33,
                type: 'essay',
                level: 'C2',
                topic: 'Zat Adiktif',
                question: 'Sebutkan masing-masing 1 contoh zat adiktif golongan Stimulan, Depresan, dan Halusinogen beserta pengaruh utamanya terhadap kerja sistem saraf pusat!',
                rubrik: 'Skor Max 20: Stimulan (Amfetamin/Kafein - mempercepat kerja saraf); Depresan (Alkohol/Barbiturat - menekan/mempersimpan kerja saraf); Halusinogen (Ganja/LSD - memicu khayalan/halusinasi).'
            },
            {
                id: 34,
                type: 'essay',
                level: 'C1',
                topic: 'Organ Reproduksi Manusia',
                question: 'Sebutkan 3 organ penyusun sistem reproduksi pria beserta fungsinya, DAN 3 organ penyusun sistem reproduksi wanita beserta fungsinya!',
                rubrik: 'Skor Max 20: Pria (Testis: penghasil sperma/testosteron; Epididimis: pematangan sperma; Vas Deferens: saluran sperma). Wanita (Ovarium: sel telur/estrogen; Tuba Fallopi: pembuahan; Uterus: tempat tumbuh janin).'
            },
            {
                id: 35,
                type: 'essay',
                level: 'C4',
                topic: 'Teknologi Sistem Reproduksi',
                question: 'Sepasang suami istri belum memiliki keturunan karena pemeriksaan menunjukkan kedua saluran tuba fallopi sang istri mengalami penyumbatan total permanen. Berikan rekomendasi solusi teknologi reproduksi medis yang paling tepat beserta langkah ringkas prosedurnya!',
                rubrik: 'Skor Max 20: Merekomendasikan Bayi Tabung / In Vitro Fertilization (IVF). Prosedur: Pengambilan sel telur matang & sperma -> Pembuahan di laboratorium luar tubuh -> Transfer embrio langsung ke dalam uterus.'
            }
        ]
    };

    window.IPA_DATA = IPA_DATA;

})(window);
