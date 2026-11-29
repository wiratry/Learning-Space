/* ==========================================================================
   Database Soal PJOK Kelas 9 — SAS Ganjil 2026/2027
   Berdasarkan Kisi-Kisi Resmi PJOK IX (40 PG + 5 Esai)
   ========================================================================== */

(function (window) {
    'use strict';

    const PJOK_DATA = {
        subjectId: 'pjok',
        subjectName: 'PJOK',
        semester: 'Ganjil 2026/2027',
        timeLimitMinutes: 90,

        kisiKisi: [
            { range: '1 – 10', topic: 'Sepak Bola', indicator: 'Teknik passing, dribbling, shooting, heading, menghentikan bola, aturan, kiper, & tujuan permainan', level: 'C1–C3' },
            { range: '11 – 20', topic: 'Bola Voli', indicator: 'Jumlah pemain, passing bawah/atas, servis, smash, blocking, rotasi, organisasi, skor, & analisis teknik', level: 'C1–C3' },
            { range: '21 – 30', topic: 'Renang', indicator: 'Macam gaya, gaya bebas, pernapasan, gaya dada, meluncur, keselamatan, koordinasi, perlengkapan, & manfaat', level: 'C1–C3' },
            { range: '31 – 40', topic: 'Kebugaran Jasmani', indicator: 'Pengertian, kekuatan, daya tahan, kelentukan, kelincahan, kecepatan, pemanasan, pendinginan, & pola latihan', level: 'C1–C3' },
            { range: '41 – 45 (Esai)', topic: 'Uraian PJOK Kelas IX', indicator: 'Teknik dasar sepak bola, perbedaan passing voli, tahapan gaya bebas, komponen & manfaat kebugaran', level: 'C2–C3' }
        ],

        questions: [
            // --- PILIHAN GANDA (1 - 40) ---
            {
                id: 1,
                type: 'pg',
                level: 'C1',
                topic: 'Sepak bola',
                question: 'Bagian kaki yang paling umum digunakan untuk mengoper bola jarak pendek dengan akurasi dan kontrol yang baik dalam permainan sepak bola adalah...',
                options: [
                    'A. Kaki bagian dalam',
                    'B. Tumit kaki',
                    'C. Ujung jari kaki (toe)',
                    'D. Telapak kaki bagian luar saja'
                ],
                answer: 0,
                explanation: 'Passing menggunakan kaki bagian dalam memberikan bidang sentuh yang luas dan rata sehingga arah serta kekuatan umpan jarak pendek lebih terkontrol.'
            },
            {
                id: 2,
                type: 'pg',
                level: 'C2',
                topic: 'Sepak bola',
                question: 'Teknik menggiring bola (dribbling) dengan punggung kaki bagian luar paling tepat digunakan pemain ketika...',
                options: [
                    'A. Berlari cepat menggiring bola di ruang terbuka sambil mengecoh lawan',
                    'B. Melakukan operan pelan di kotak penalti sendiri',
                    'C. Menahan bola pantul tinggi dari udara',
                    'D. Menjaga garis gawang sebagai kiper'
                ],
                answer: 0,
                explanation: 'Dribbling dengan punggung kaki bagian luar memudahkan dorongan bola ke arah luar/samping saat berlari kencang melewati lawan.'
            },
            {
                id: 3,
                type: 'pg',
                level: 'C2',
                topic: 'Sepak bola',
                question: 'Untuk menghasilkan tendangan ke arah gawang (shooting) yang keras, menukik, dan terarah dari luar kotak penalti, perkenaan bola yang paling sesuai adalah...',
                options: [
                    'A. Punggung kaki (kura-kura kaki)',
                    'B. Sisi tumit belakang',
                    'C. Ujung sepatu bagian depan',
                    'D. Betis bagian dalam'
                ],
                answer: 0,
                explanation: 'Tendangan dengan punggung kaki (instep) memungkinkan transfer tenaga ayunan tungkai yang besar sehingga laju bola kencang.'
            },
            {
                id: 4,
                type: 'pg',
                level: 'C1',
                topic: 'Sepak bola',
                question: 'Jumlah pemain resmi setiap tim yang berada di lapangan dalam pertandingan sepak bola standar adalah...',
                options: [
                    'A. 11 orang (termasuk penjaga gawang)',
                    'B. 9 orang',
                    'C. 7 orang',
                    'D. 6 orang'
                ],
                answer: 0,
                explanation: 'Setiap kesebelasan dalam sepak bola terdiri atas 11 pemain inti di lapangan, termasuk 1 penjaga gawang.'
            },
            {
                id: 5,
                type: 'pg',
                level: 'C1',
                topic: 'Sepak bola',
                question: 'Bagian kepala yang tepat digunakan untuk menyundul bola (heading) agar arah sundulan terarah dan aman adalah...',
                options: [
                    'A. Dahi (bagian depan atas kepala)',
                    'B. Ubun-ubun paling atas',
                    'C. Bagian belakang kepala (tengkuk)',
                    'D. Pelipis samping kepala'
                ],
                answer: 0,
                explanation: 'Dahi memiliki permukaan yang cukup lebar dan kuat serta memungkinkan mata tetap mengarah ke bola saat menyundul.'
            },
            {
                id: 6,
                type: 'pg',
                level: 'C2',
                topic: 'Sepak bola',
                question: 'Prinsip utama saat menghentikan bola (controlling/stopping) yang datang datar adalah...',
                options: [
                    'A. Menarik kaki sedikit ke belakang saat bola menyentuh kaki untuk meredam laju bola',
                    'B. Menendang keras bola kembali ke arah datangnya',
                    'C. Mengangkat kaki setinggi pinggang tanpa menekuk lutut',
                    'D. Membiarkan bola memantul bebas melewati garis belakang'
                ],
                answer: 0,
                explanation: 'Menarik bagian tubuh yang menyentuh bola (retracting) mengurangi pantulan liar sehingga bola mudah dikuasai.'
            },
            {
                id: 7,
                type: 'pg',
                level: 'C1',
                topic: 'Sepak bola',
                question: 'Jika seluruh bagian bola melewati garis gawang di luar tiang gawang dan sentuhan terakhir berasal dari pemain bertahan, keputusan wasit yang tepat adalah...',
                options: [
                    'A. Tendangan sudut (corner kick) untuk tim penyerang',
                    'B. Tendangan gawang (goal kick) untuk tim bertahan',
                    'C. Tendangan bebas tidak langsung di tengah lapangan',
                    'D. Lemparan ke dalam (throw-in)'
                ],
                answer: 0,
                explanation: 'Bola yang keluar melewati garis gawang akibat sentuhan terakhir pemain bertahan menghasilkan tendangan sudut bagi tim lawan.'
            },
            {
                id: 8,
                type: 'pg',
                level: 'C3',
                topic: 'Sepak bola',
                question: 'Dalam situasi serangan balik cepat 3 lawan 2, pemain pembawa bola melihat rekan setimnya berlari bebas di sisi kanan tanpa kawalan ketat. Keputusan teknik passing yang paling efektif adalah...',
                options: [
                    'A. Mengumpan datar terukur ke ruang kosong di depan lari rekan setim',
                    'B. Menggiring bola sendirian menabrak dua pemain bertahan lawan',
                    'C. Mengoper bola ke belakang ke arah kiper sendiri',
                    'D. Menendang bola lambung tinggi ke luar lapangan'
                ],
                answer: 0,
                explanation: 'Umpan terobosan/datar ke ruang kosong memaksimalkan keunggulan jumlah pemain dan membuka peluang tembakan bebas.'
            },
            {
                id: 9,
                type: 'pg',
                level: 'C1',
                topic: 'Sepak bola',
                question: 'Tugas utama penjaga gawang (kiper) dalam permainan sepak bola adalah...',
                options: [
                    'A. Mencegah bola masuk ke gawang sendiri dan boleh menggunakan tangan di dalam kotak penalti miliknya',
                    'B. Menjadi pencetak gol utama di garis tengah lapangan',
                    'C. Melakukan lemparan ke dalam di seluruh area lapangan',
                    'D. Mengatur pergantian pemain cadangan'
                ],
                answer: 0,
                explanation: 'Penjaga gawang bertugas mempertahankan gawang dan memiliki hak menggunakan tangan hanya di dalam area kotak penaltinya.'
            },
            {
                id: 10,
                type: 'pg',
                level: 'C2',
                topic: 'Sepak bola',
                question: 'Tujuan utama bermain sepak bola secara sportif dan terorganisasi adalah...',
                options: [
                    'A. Memasukkan bola ke gawang lawan sebanyak-banyaknya dan mempertahankan gawang sendiri sesuai aturan',
                    'B. Menguasai bola selama mungkin tanpa pernah menyerang gawang lawan',
                    'C. Menghabiskan waktu pertandingan dengan pelanggaran taktis',
                    'D. Mengumpulkan jumlah tendangan sudut terbanyak'
                ],
                answer: 0,
                explanation: 'Kemenangan dalam sepak bola ditentukan oleh selisih gol sah yang tercipta ke gawang lawan dalam batas waktu pertandingan.'
            },
            {
                id: 11,
                type: 'pg',
                level: 'C1',
                topic: 'Bola voli',
                question: 'Jumlah pemain setiap tim yang bermain di lapangan dalam satu set pertandingan bola voli resmi adalah...',
                options: [
                    'A. 6 orang',
                    'B. 5 orang',
                    'C. 7 orang',
                    'D. 8 orang'
                ],
                answer: 0,
                explanation: 'Setiap regu bola voli terdiri atas 6 pemain di lapangan yang menempati posisi tertentu.'
            },
            {
                id: 12,
                type: 'pg',
                level: 'C1',
                topic: 'Bola voli',
                question: 'Dalam teknik passing bawah bola voli, perkenaan bola yang ideal berada pada bagian...',
                options: [
                    'A. Lengan bawah bagian depan (di atas pergelangan tangan)',
                    'B. Telapak tangan yang terbuka lebar',
                    'C. Siku bagian belakang',
                    'D. Ujung jari-jari tangan'
                ],
                answer: 0,
                explanation: 'Passing bawah menggunakan kedua lengan bawah yang dirapatkan dan diluruskan agar pantulan bola stabil dan terkendali.'
            },
            {
                id: 13,
                type: 'pg',
                level: 'C1',
                topic: 'Bola voli',
                question: 'Passing atas dalam bola voli paling sesuai digunakan untuk...',
                options: [
                    'A. Mengumpan bola tinggi dan terarah kepada spiker/penyerang',
                    'B. Menerima bola smash keras yang menukik tajam ke lantai',
                    'C. Menyelamatkan bola yang menyentuh lantai',
                    'D. Melakukan servis awal dari luar garis belakang'
                ],
                answer: 0,
                explanation: 'Passing atas memudahkan pengaturan arah, ketinggian, dan tempo umpan untuk memudahkan serangan smash.'
            },
            {
                id: 14,
                type: 'pg',
                level: 'C2',
                topic: 'Bola voli',
                question: 'Servis dalam permainan bola voli berfungsi sebagai...',
                options: [
                    'A. Pukulan pembuka untuk memulai permainan/rally dan menyulitkan penerimaan lawan',
                    'B. Bendungan di depan net terhadap serangan lawan',
                    'C. Pengganti pergantian pemain saat set berlangsung',
                    'D. Tanda berakhirnya satu set pertandingan'
                ],
                answer: 0,
                explanation: 'Servis dilakukan dari daerah servis untuk menerbangkan bola melewati net ke area lawan sekaligus memulai rally.'
            },
            {
                id: 15,
                type: 'pg',
                level: 'C2',
                topic: 'Bola voli',
                question: 'Gerakan memukul bola dengan keras dan menukik ke arah lapangan lawan yang berada di atas ketinggian net disebut...',
                options: [
                    'A. Smash (spike)',
                    'B. Passing bawah',
                    'C. Dig',
                    'D. Tosser'
                ],
                answer: 0,
                explanation: 'Smash adalah pukulan keras menukik di atas net sebagai teknik serangan utama dalam bola voli.'
            },
            {
                id: 16,
                type: 'pg',
                level: 'C2',
                topic: 'Bola voli',
                question: 'Blocking (membendung) di dekat net dilakukan pemain bertahan dengan tujuan...',
                options: [
                    'A. Menahan atau memantulkan kembali serangan smash lawan agar tidak masuk ke area sendiri',
                    'B. Memulai servis dari garis belakang lapangan',
                    'C. Mengganti posisi libero saat bola mati',
                    'D. Meminta waktu istirahat (time-out)'
                ],
                answer: 0,
                explanation: 'Block bertujuan menghadang laju bola smash lawan di atas bibir net.'
            },
            {
                id: 17,
                type: 'pg',
                level: 'C1',
                topic: 'Bola voli',
                question: 'Setiap kali regu penerima servis mendapatkan hak melakukan servis, rotasi posisi pemain di lapangan bergeser ke arah...',
                options: [
                    'A. Searah jarum jam',
                    'B. Berlawanan arah jarum jam secara acak',
                    'C. Hanya bertukar antara pemain depan dan belakang',
                    'D. Tidak pernah bergeser sepanjang pertandingan'
                ],
                answer: 0,
                explanation: 'Rotasi bola voli dilakukan satu posisi searah jarum jam setiap kali tim berhasil merebut hak servis.'
            },
            {
                id: 18,
                type: 'pg',
                level: 'C1',
                topic: 'Bola voli',
                question: 'Induk organisasi bola voli tingkat nasional di Indonesia adalah...',
                options: [
                    'A. PBVSI',
                    'B. PSSI',
                    'C. PBSI',
                    'D. PRSI'
                ],
                answer: 0,
                explanation: 'Persatuan Bola Voli Seluruh Indonesia (PBVSI) adalah organisasi resmi pengatur bola voli di Indonesia.'
            },
            {
                id: 19,
                type: 'pg',
                level: 'C2',
                topic: 'Bola voli',
                question: 'Pada sistem rally point dalam bola voli modern, satu set reguler umumnya berakhir pada poin...',
                options: [
                    'A. 25 poin (dengan selisih minimal 2 poin bila terjadi jus/deuce)',
                    'B. 15 poin tanpa selisih',
                    'C. 21 poin',
                    'D. 30 poin'
                ],
                answer: 0,
                explanation: 'Set standar menggunakan rally point hingga 25 poin dan wajib unggul selisih 2 angka jika imbang 24-24.'
            },
            {
                id: 20,
                type: 'pg',
                level: 'C3',
                topic: 'Bola voli',
                question: 'Ketika bola hasil servis lawan melambung cukup tinggi dan pelan ke arah pemain di garis belakang, tindakan teknik yang paling tepat adalah...',
                options: [
                    'A. Melakukan passing bawah yang terarah ke pengumpan (tosser) di depan net',
                    'B. Melakukan smash langsung dari garis belakang',
                    'C. Membiarkan bola jatuh di garis batas',
                    'D. Melakukan block di area garis serang'
                ],
                answer: 0,
                explanation: 'Passing bawah tepat untuk menerima bola datang dari bawah/servis dan mengarahkannya ke tosser untuk membangun serangan.'
            },
            {
                id: 21,
                type: 'pg',
                level: 'C1',
                topic: 'Renang',
                question: 'Berikut ini yang termasuk macam-macam gaya dalam olahraga renang resmi adalah...',
                options: [
                    'A. Gaya bebas, gaya dada, gaya punggung, dan gaya kupu-kupu',
                    'B. Gaya bebas, gaya lari, gaya lompat, dan gaya guling',
                    'C. Gaya katak, gaya tengkurap, dan gaya melayang saja',
                    'D. Gaya berjalan, gaya jongkok, dan gaya telentang'
                ],
                answer: 0,
                explanation: 'Empat gaya renang baku yang diperlombakan adalah gaya bebas (crawl), gaya dada (breaststroke), gaya punggung (backstroke), dan gaya kupu-kupu (butterfly).'
            },
            {
                id: 22,
                type: 'pg',
                level: 'C2',
                topic: 'Renang',
                question: 'Ciri khas gerakan tungkai pada renang gaya bebas adalah...',
                options: [
                    'A. Gerakan naik-turun bergantian dari pangkal paha dengan lutut sedikit rileks',
                    'B. Gerakan menendang ke samping seperti gunting terbuka lebar',
                    'C. Gerakan kaki ditarik ke samping lalu dilesatkan ke belakang seperti katak',
                    'D. Kaki diam kaku tanpa gerakan'
                ],
                answer: 0,
                explanation: 'Tendangan kaki gaya bebas (flutter kick) dilakukan bergantian ke atas dan ke bawah secara berkesinambungan.'
            },
            {
                id: 23,
                type: 'pg',
                level: 'C2',
                topic: 'Renang',
                question: 'Teknik pengambilan napas yang tepat saat berenang gaya bebas adalah...',
                options: [
                    'A. Memiringkan kepala ke salah satu sisi bersamaan dengan ayunan lengan, lalu mengembuskan udara di dalam air',
                    'B. Mengangkat kepala lurus ke depan tinggi-tinggi setiap kali mengayuh',
                    'C. Menarik napas di dalam air dan mengembuskannya di udara',
                    'D. Menahan napas penuh sejak start hingga finis tanpa mengembuskan'
                ],
                answer: 0,
                explanation: 'Pengambilan napas dilakukan dengan memutar kepala ke samping saat lengan membuka jalan, sementara buang napas dilakukan di dalam air.'
            },
            {
                id: 24,
                type: 'pg',
                level: 'C1',
                topic: 'Renang',
                question: 'Renang gaya dada sering juga disebut masyarakat dengan istilah...',
                options: [
                    'A. Gaya katak',
                    'B. Gaya kupu-kupu',
                    'C. Gaya bebas',
                    'D. Gaya punggung'
                ],
                answer: 0,
                explanation: 'Pola dorongan tungkai dan lengan pada gaya dada menyerupai gerakan kaki katak saat berenang.'
            },
            {
                id: 25,
                type: 'pg',
                level: 'C2',
                topic: 'Renang',
                question: 'Sikap tubuh yang benar saat melakukan gerakan meluncur di air adalah...',
                options: [
                    'A. Posisi tubuh lurus sejajar permukaan air (streamline) dengan kedua lengan lurus ke depan',
                    'B. Posisi tubuh tegak lurus ke dasar kolam',
                    'C. Pinggul diturunkan sedalam mungkin ke dasar kolam',
                    'D. Kepala mendongak ke atas dengan kaki menggantung'
                ],
                answer: 0,
                explanation: 'Posisi streamline meminimalkan hambatan air sehingga luncuran menjadi jauh dan efisien.'
            },
            {
                id: 26,
                type: 'pg',
                level: 'C2',
                topic: 'Renang',
                question: 'Aturan keselamatan dasar sebelum masuk ke kolam renang yang wajib dipatuhi adalah...',
                options: [
                    'A. Melakukan pemanasan otot dan memperhatikan kedalaman kolam sebelum melompat',
                    'B. Berlari kencang di pinggir kolam yang licin',
                    'C. Melompat langsung ke kolam dangkal dengan posisi kepala terlebih dahulu',
                    'D. Berenang sendirian tanpa pengawasan di area dalam'
                ],
                answer: 0,
                explanation: 'Pemanasan mencegah kram otot, dan mengecek kedalaman kolam mencegah benturan fatal.'
            },
            {
                id: 27,
                type: 'pg',
                level: 'C2',
                topic: 'Renang',
                question: 'Koordinasi gerakan yang baik dalam berenang gaya bebas ditunjukkan oleh...',
                options: [
                    'A. Keselarasan antara tarikan lengan, tendangan kaki berirama, dan pengambilan napas teratur',
                    'B. Gerakan kaki sangat cepat tetapi lengan berhenti total',
                    'C. Menoleh ke segala arah tanpa ritme napas',
                    'D. Mengangkat tubuh keluar dari air setiap kayuhan'
                ],
                answer: 0,
                explanation: 'Efisiensi renang bergantung pada koordinasi harmonis antara lengan, kaki, dan pernapasan.'
            },
            {
                id: 28,
                type: 'pg',
                level: 'C1',
                topic: 'Renang',
                question: 'Perlengkapan renang yang berfungsi melindungi mata dari iritasi kaporit dan memperjelas pandangan di bawah air adalah...',
                options: [
                    'A. Kacamata renang (goggles)',
                    'B. Pelampung ban besar',
                    'C. Sepatu kets olahraga',
                    'D. Handuk mandi'
                ],
                answer: 0,
                explanation: 'Kacamata renang melindungi mata dari air berklorin/kaporit serta membantu visibilitas di dalam air.'
            },
            {
                id: 29,
                type: 'pg',
                level: 'C2',
                topic: 'Renang',
                question: 'Salah satu manfaat utama olahraga renang secara rutin bagi kesehatan tubuh adalah...',
                options: [
                    'A. Melatih daya tahan jantung-paru serta menguatkan otot hampir seluruh tubuh dengan benturan sendi minimal',
                    'B. Menurunkan kapasitas paru-paru secara drastis',
                    'C. Menyebabkan kekakuan permanen pada sendi bahu',
                    'D. Menggantikan kebutuhan tidur malam'
                ],
                answer: 0,
                explanation: 'Renang merupakan latihan kardiorespirasi yang sangat baik dan bersifat low-impact terhadap persendian.'
            },
            {
                id: 30,
                type: 'pg',
                level: 'C3',
                topic: 'Renang',
                question: 'Jika seorang perenang pemula tiba-tiba merasa kelelahan dan mulai panik di bagian kolam yang cukup dalam, tindakan paling aman yang sebaiknya dilakukan adalah...',
                options: [
                    'A. Berusaha tetap tenang, mengapung/berpegangan pada tepi atau lintasan kolam, lalu meminta bantuan petugas',
                    'B. Meronta-ronta keras sambil menekan kepala ke bawah',
                    'C. Berenang melawan arus sekuat tenaga hingga kehabisan napas',
                    'D. Menarik perenang lain ke bawah air'
                ],
                answer: 0,
                explanation: 'Ketenangan dan berpegangan pada tepi/pelampung membantu menjaga daya apung dan keselamatan hingga pertolongan tiba.'
            },
            {
                id: 31,
                type: 'pg',
                level: 'C1',
                topic: 'Kebugaran jasmani',
                question: 'Pengertian kebugaran jasmani yang paling tepat adalah...',
                options: [
                    'A. Kemampuan tubuh melakukan aktivitas fisik sehari-hari secara efektif dan efisien tanpa mengalami kelelahan yang berlebihan',
                    'B. Kemampuan mengangkat beban terberat saja tanpa daya tahan',
                    'C. Kondisi tubuh yang tidak pernah tidur',
                    'D. Kemampuan berlari sprint jarak pendek saja'
                ],
                answer: 0,
                explanation: 'Kebugaran jasmani mencerminkan kesiapan fisik untuk beraktivitas harian dengan bugar dan masih memiliki cadangan energi.'
            },
            {
                id: 32,
                type: 'pg',
                level: 'C2',
                topic: 'Kebugaran jasmani',
                question: 'Bentuk latihan sederhana yang dominan melatih kekuatan (strength) otot lengan dan bahu adalah...',
                options: [
                    'A. Push-up',
                    'B. Sit-up',
                    'C. Lari jarak jauh 3 km',
                    'D. Cium lutut duduk'
                ],
                answer: 0,
                explanation: 'Push-up menumpukan beban tubuh pada lengan, bahu, dan dada sehingga melatih kekuatan otot bagian atas.'
            },
            {
                id: 33,
                type: 'pg',
                level: 'C2',
                topic: 'Kebugaran jasmani',
                question: 'Latihan yang paling sesuai untuk meningkatkan daya tahan jantung dan paru-paru (daya tahan aerobik) adalah...',
                options: [
                    'A. Jogging atau lari santai berdurasi cukup secara teratur',
                    'B. Angkat beban maksimal satu kali (1RM)',
                    'C. Peregangan statis diam di tempat',
                    'D. Duduk diam selama 60 menit'
                ],
                answer: 0,
                explanation: 'Aktivitas ritmis berkelanjutan seperti jogging melatih efisiensi sistem kardiovaskular dan pernapasan.'
            },
            {
                id: 34,
                type: 'pg',
                level: 'C2',
                topic: 'Kebugaran jasmani',
                question: 'Kemampuan persendian dan otot untuk bergerak secara leluasa dalam ruang gerak maksimal tanpa rasa nyeri disebut...',
                options: [
                    'A. Kelentukan (flexibility)',
                    'B. Kecepatan (speed)',
                    'C. Daya ledak (power)',
                    'D. Keseimbangan (balance)'
                ],
                answer: 0,
                explanation: 'Kelentukan menentukan luas gerak sendi dan elastisitas otot.'
            },
            {
                id: 35,
                type: 'pg',
                level: 'C2',
                topic: 'Kebugaran jasmani',
                question: 'Kelincahan (agility) adalah kemampuan seseorang untuk...',
                options: [
                    'A. Mengubah arah dan posisi tubuh dengan cepat dan tepat tanpa kehilangan keseimbangan',
                    'B. Menahan napas di dalam air paling lama',
                    'C. Melenturkan punggung ke belakang',
                    'D. Menjaga posisi diam dalam waktu lama'
                ],
                answer: 0,
                explanation: 'Kelincahan menggabungkan kecepatan dan kontrol tubuh saat mengubah arah gerak, seperti pada latihan shuttle run atau zig-zag run.'
            },
            {
                id: 36,
                type: 'pg',
                level: 'C2',
                topic: 'Kebugaran jasmani',
                question: 'Contoh latihan yang bertujuan utama melatih kecepatan (speed) lari adalah...',
                options: [
                    'A. Lari cepat jarak pendek (sprint 30–50 meter)',
                    'B. Peregangan otot leher',
                    'C. Sit-up lambat',
                    'D. Berjalan santai di taman'
                ],
                answer: 0,
                explanation: 'Sprint jarak pendek melatih frekuensi langkah dan kecepatan gerak berpindah tempat dalam waktu singkat.'
            },
            {
                id: 37,
                type: 'pg',
                level: 'C2',
                topic: 'Kebugaran jasmani',
                question: 'Manfaat utama melakukan pemanasan (warming-up) sebelum berolahraga inti adalah...',
                options: [
                    'A. Meningkatkan suhu tubuh, aliran darah ke otot, serta mengurangi risiko cedera/kram otot',
                    'B. Membuat otot langsung kelelahan sebelum bertanding',
                    'C. Menggantikan kebutuhan minum air putih',
                    'D. Menurunkan denyut jantung serendah mungkin'
                ],
                answer: 0,
                explanation: 'Pemanasan menyiapkan sistem saraf, otot, dan peredaran darah agar siap menerima beban latihan inti.'
            },
            {
                id: 38,
                type: 'pg',
                level: 'C2',
                topic: 'Kebugaran jasmani',
                question: 'Gerakan sit-up secara teratur dan benar terutama melatih kekuatan dan daya tahan otot...',
                options: [
                    'A. Perut (abdominis)',
                    'B. Betis belakang',
                    'C. Jari tangan',
                    'D. Leher samping'
                ],
                answer: 0,
                explanation: 'Sit-up melibatkan kontraksi otot dinding perut untuk mengangkat badan ke arah lutut.'
            },
            {
                id: 39,
                type: 'pg',
                level: 'C2',
                topic: 'Kebugaran jasmani',
                question: 'Pendinginan (cooling-down) setelah selesai berolahraga bermanfaat untuk...',
                options: [
                    'A. Menurunkan denyut jantung dan laju napas secara bertahap serta membantu pemulihan otot',
                    'B. Meningkatkan ketegangan otot secara mendadak',
                    'C. Memulai intensitas lari paling tinggi',
                    'D. Menghindari peregangan setelah latihan'
                ],
                answer: 0,
                explanation: 'Pendinginan menormalkan sirkulasi darah secara bertahap dan mengurangi kekakuan pasca-aktivitas.'
            },
            {
                id: 40,
                type: 'pg',
                level: 'C3',
                topic: 'Kebugaran jasmani',
                question: 'Seorang siswa ingin meningkatkan kebugaran jasmani secara aman dan berkelanjutan. Pola latihan sehat yang paling tepat diterapkan adalah...',
                options: [
                    'A. Berlatih rutin 3–5 kali seminggu dengan prinsip bertahap (progresif), diawali pemanasan dan diakhiri pendinginan',
                    'B. Berlatih berat seharian penuh hanya sekali sebulan tanpa pemanasan',
                    'C. Memaksakan beban maksimal saat tubuh sedang sakit atau kurang tidur',
                    'D. Melewatkan waktu istirahat dan hidrasi'
                ],
                answer: 0,
                explanation: 'Kebugaran tercapai optimal melalui latihan teratur, bertahap sesuai kemampuan, disertai pemanasan, pendinginan, dan istirahat cukup.'
            },

            // --- SOAL ESAI / URAIAN (41 - 45) ---
            {
                id: 41,
                type: 'essay',
                level: 'C2',
                topic: 'Sepak bola',
                question: 'Jelaskan 3 teknik dasar dalam permainan sepak bola (misalnya passing, dribbling, dan shooting) beserta fungsi singkat masing-masing dalam permainan!',
                rubrik: 'Skor Max 20: Menyebutkan dan menjelaskan 3 teknik dasar sepak bola secara tepat beserta fungsinya (passing untuk mengoper/mengatur aliran bola, dribbling untuk membawa bola melewati lawan, shooting untuk mengarahkan bola ke gawang).'
            },
            {
                id: 42,
                type: 'essay',
                level: 'C2',
                topic: 'Bola voli',
                question: 'Jelaskan perbedaan utama antara passing bawah dan passing atas dalam permainan bola voli ditinjau dari perkenaan bola dan situasi penggunaannya!',
                rubrik: 'Skor Max 20: Menjelaskan bahwa passing bawah menggunakan kedua lengan bawah yang dirapatkan untuk bola rendah/servis/smash, sedangkan passing atas menggunakan ujung jari tangan di atas dahi untuk mengumpan/mengatur serangan.'
            },
            {
                id: 43,
                type: 'essay',
                level: 'C2',
                topic: 'Renang',
                question: 'Jelaskan tahapan dasar gerakan renang gaya bebas mulai dari posisi meluncur, gerakan tungkai, gerakan lengan, hingga pengambilan napas!',
                rubrik: 'Skor Max 20: Menguraikan posisi tubuh streamline saat meluncur, tendangan kaki naik-turun bergantian, kayuhan lengan bergantian memutar, dan pengambilan napas ke samping dengan buang napas di dalam air.'
            },
            {
                id: 44,
                type: 'essay',
                level: 'C2',
                topic: 'Kebugaran jasmani',
                question: 'Sebutkan dan jelaskan 4 komponen kebugaran jasmani (misalnya kekuatan, daya tahan, kelentukan, dan kelincahan/kecepatan) beserta contoh bentuk latihannya!',
                rubrik: 'Skor Max 20: Menjelaskan 4 komponen kebugaran jasmani dengan tepat beserta contoh latihan yang sesuai (push-up/sit-up, lari jarak jauh, peregangan/cium lutut, shuttle run/sprint).'
            },
            {
                id: 45,
                type: 'essay',
                level: 'C3',
                topic: 'Kebugaran jasmani',
                question: 'Jelaskan manfaat latihan kebugaran jasmani secara teratur bagi kesehatan fisik maupun aktivitas belajar siswa SMP sehari-hari!',
                rubrik: 'Skor Max 20: Menguraikan manfaat fisik (jantung/paru lebih kuat, otot terlatih, tidak mudah lelah, daya tahan tubuh meningkat) dan manfaat aktivitas belajar (konsentrasi lebih baik, suasana hati lebih segar, produktivitas terjaga).'
            }
        ]
    };

    window.PJOK_DATA = PJOK_DATA;

})(window);
