/* ==========================================================================
   Konfigurasi 6 Mata Pelajaran SMP Kelas 9 — Semester Ganjil 2026/2027
   ========================================================================== */

(function (window) {
    'use strict';

    const SUBJECTS_CONFIG = [
        {
            id: 'ips',
            name: 'IPS',
            fullName: 'Ilmu Pengetahuan Sosial',
            icon: 'fa-solid fa-earth-asia',
            accentColor: '#4f46e5',
            kisiReady: true,
            dataGlobalKey: 'QUIZ_DATA',
            description: 'Perubahan sosial, modernisasi, globalisasi, kearifan lokal, lembaga keuangan, interaksi digital, & literasi finansial.',
            levels: [
                { id: 'utama', label: 'Level PAS Utama', tier: 'Lengkap (40 PG + 5 Essay)', icon: 'fa-solid fa-crown' },
                { id: 'alt1', label: 'Level 1', tier: 'Mudah (C1–C2)', icon: 'fa-solid fa-seedling' },
                { id: 'alt2', label: 'Level 2', tier: 'Menengah Bawah (C2–C3)', icon: 'fa-solid fa-compass' },
                { id: 'alt3', label: 'Level 3', tier: 'Menengah (C3–C4)', icon: 'fa-solid fa-scale-balanced' },
                { id: 'alt4', label: 'Level 4', tier: 'Tinggi (HOTS Analisis)', icon: 'fa-solid fa-fire' },
                { id: 'alt5', label: 'Level 5', tier: 'Super HOTS', icon: 'fa-solid fa-bolt' }
            ]
        },
        {
            id: 'ipa',
            name: 'IPA',
            fullName: 'Ilmu Pengetahuan Alam',
            icon: 'fa-solid fa-flask-vial',
            accentColor: '#0891b2',
            kisiReady: true,
            dataGlobalKey: 'IPA_DATA',
            description: 'Sistem saraf & koordinasi, indra, hormon & homeostasis, zat aditif/adiktif, serta sistem reproduksi manusia.',
            levels: [
                { id: 'utama', label: 'Level PAS Utama', tier: 'Lengkap (30 PG + 5 Uraian)', icon: 'fa-solid fa-crown' },
                { id: 'alt1', label: 'Level 1', tier: 'Dasar (C1–C2)', icon: 'fa-solid fa-seedling' },
                { id: 'alt2', label: 'Level 2', tier: 'Penerapan (C2–C3)', icon: 'fa-solid fa-compass' },
                { id: 'alt3', label: 'Level 3', tier: 'Analisis (C3–C4)', icon: 'fa-solid fa-fire' }
            ]
        },
        {
            id: 'matematika',
            name: 'Matematika',
            fullName: 'Matematika Kelas IX',
            icon: 'fa-solid fa-square-root-variable',
            accentColor: '#0284c7',
            kisiReady: true,
            dataGlobalKey: 'MATH_DATA',
            description: 'SPLDV, kesebangunan & kekongruenan, bangun ruang sisi datar, serta bangun ruang sisi lengkung.',
            levels: [
                { id: 'utama', label: 'Level PAS Utama', tier: 'Lengkap (30 PG + 5 Uraian)', icon: 'fa-solid fa-crown' },
                { id: 'alt1', label: 'Level 1', tier: 'Dasar (C1–C2)', icon: 'fa-solid fa-seedling' },
                { id: 'alt2', label: 'Level 2', tier: 'Penerapan (C2–C3)', icon: 'fa-solid fa-compass' },
                { id: 'alt3', label: 'Level 3', tier: 'Analisis (C3–C4)', icon: 'fa-solid fa-fire' }
            ]
        },
        {
            id: 'bahasa-indonesia',
            name: 'Bahasa Indonesia',
            fullName: 'Bahasa Indonesia Kelas IX',
            icon: 'fa-solid fa-feather-pointed',
            accentColor: '#0d9488',
            kisiReady: true,
            dataGlobalKey: 'INDO_DATA',
            description: 'Teks deskripsi, cerpen ke teks prosedur, wawancara, esai, teks rekon, serta fakta, opini, & asumsi (HOTS C4–C6).',
            levels: [
                { id: 'utama', label: 'Level PAS Utama', tier: 'Lengkap (40 PG + 5 Esai)', icon: 'fa-solid fa-crown' },
                { id: 'alt1', label: 'Level 1', tier: 'Analisis Teks (C4)', icon: 'fa-solid fa-seedling' },
                { id: 'alt2', label: 'Level 2', tier: 'Evaluasi Teks (C5)', icon: 'fa-solid fa-compass' },
                { id: 'alt3', label: 'Level 3', tier: 'Kreasi Teks (C6)', icon: 'fa-solid fa-fire' }
            ]
        },
        {
            id: 'pjok',
            name: 'PJOK',
            fullName: 'Pendidikan Jasmani, Olahraga, dan Kesehatan',
            icon: 'fa-solid fa-person-running',
            accentColor: '#16a34a',
            kisiReady: true,
            dataGlobalKey: 'PJOK_DATA',
            description: 'Sepak bola, bola voli, renang (gaya bebas, dada, keselamatan), serta kebugaran jasmani.',
            levels: [
                { id: 'utama', label: 'Level PAS Utama', tier: 'Lengkap (40 PG + 5 Esai)', icon: 'fa-solid fa-crown' },
                { id: 'alt1', label: 'Level 1', tier: 'Dasar (C1–C2)', icon: 'fa-solid fa-seedling' },
                { id: 'alt2', label: 'Level 2', tier: 'Penerapan (C2–C3)', icon: 'fa-solid fa-compass' },
                { id: 'alt3', label: 'Level 3', tier: 'Analisis Gerak (C3)', icon: 'fa-solid fa-fire' }
            ]
        },
        {
            id: 'ppkn',
            name: 'PPKn',
            fullName: 'Pendidikan Pancasila dan Kewarganegaraan',
            icon: 'fa-solid fa-landmark-dome',
            accentColor: '#dc2626',
            kisiReady: true,
            dataGlobalKey: 'PPKN_DATA',
            description: 'Semangat Pancasila, hubungan Pancasila & UUD NRI 1945 / Bhinneka Tunggal Ika, hak & kewajiban, serta kemerdekaan berpendapat.',
            levels: [
                { id: 'utama', label: 'Level PAS Utama', tier: 'Lengkap (40 PG + Uraian)', icon: 'fa-solid fa-crown' },
                { id: 'alt1', label: 'Level 1', tier: 'Dasar (C1–C2)', icon: 'fa-solid fa-seedling' },
                { id: 'alt2', label: 'Level 2', tier: 'Penerapan (C2–C3)', icon: 'fa-solid fa-compass' },
                { id: 'alt3', label: 'Level 3', tier: 'Analisis Kasus (C3–C4)', icon: 'fa-solid fa-fire' }
            ]
        }
    ];

    window.SUBJECTS_CONFIG = SUBJECTS_CONFIG;

})(window);
