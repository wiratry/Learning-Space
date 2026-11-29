/* ==========================================================================
   Storage & Analytics Service — Portal Ujian SMP Kelas 9
   ========================================================================== */

(function (window) {
    'use strict';

    const STORAGE_KEYS = {
        STUDENT_INFO: 'pas_ips_student_info',
        EXAM_HISTORY: 'pas_ips_exam_history'
    };

    const UNIQUE_BADGES = [
        {
            minScore: 90,
            title: '🏆 Master Strategis IPS Abad 21',
            desc: 'Luar biasa! Pemahaman kritis pada materi modernisasi, globalisasi, dan literasi finansial sangat sempurna!'
        },
        {
            minScore: 80,
            title: '🌟 Analis Ekonomi & Budaya Muda',
            desc: 'Sangat baik! Memiliki penguasaan materi yang kuat pada transaksi digital dan kearifan lokal.'
        },
        {
            minScore: 70,
            title: '💡 Cendekiawan IPS Adaptif',
            desc: 'Bagus! Mampu menghubungkan konsep perubahan sosial dengan tantangan finansial modern.'
        },
        {
            minScore: 60,
            title: '📘 Pejuang Literasi Finansial',
            desc: 'Cukup baik. Tingkatkan lagi analisis pada materi lembaga keuangan dan interaksi digital.'
        },
        {
            minScore: 0,
            title: '🌱 Pembelajar Tangguh IPS',
            desc: 'Jangan berkecil hati! Pelajari kembali kisi-kisi dan pembahasan untuk meraih nilai maksimal.'
        }
    ];

    function escapeHtml(text) {
        return String(text ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    const StorageService = {
        saveStudentProfile: function (profileInput) {
            const current = this.getStudentProfile();
            const profile = {
                name: (profileInput && profileInput.name) || '',
                studentClass: (profileInput && profileInput.studentClass) || '',
                absen: (profileInput && profileInput.absen) || '',
                mode: (profileInput && profileInput.mode) || current.mode || 'exam',
                updatedAt: new Date().toISOString()
            };
            try {
                localStorage.setItem(STORAGE_KEYS.STUDENT_INFO, JSON.stringify(profile));
            } catch (e) {
                console.warn('LocalStorage error:', e);
            }
            return profile;
        },

        getStudentProfile: function () {
            try {
                const raw = localStorage.getItem(STORAGE_KEYS.STUDENT_INFO);
                const parsed = raw ? JSON.parse(raw) : {};
                return {
                    name: parsed.name || '',
                    studentClass: parsed.studentClass || '',
                    absen: parsed.absen || '',
                    mode: parsed.mode || 'exam'
                };
            } catch (e) {
                return { name: '', studentClass: '', absen: '', mode: 'exam' };
            }
        },

        getUniqueBadge: function (score) {
            return UNIQUE_BADGES.find((b) => score >= b.minScore) || UNIQUE_BADGES[UNIQUE_BADGES.length - 1];
        },

        saveExamResult: function (resultData) {
            try {
                const history = this.getExamHistory();
                const badge = this.getUniqueBadge(resultData.score);

                const record = {
                    id: 'REC-' + Date.now(),
                    date: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }),
                    studentName: resultData.studentName,
                    studentClass: resultData.studentClass,
                    absen: resultData.absen || '',
                    subjectId: resultData.subjectId || 'ips',
                    packetId: resultData.packetId,
                    packetName: resultData.packetName,
                    score: resultData.score,
                    correctCount: resultData.correctCount,
                    wrongCount: resultData.wrongCount,
                    totalQuestions: resultData.totalQuestions,
                    timeUsedFormatted: resultData.timeUsedFormatted,
                    badgeTitle: badge.title,
                    badgeDesc: badge.desc,
                    essayAnswers: resultData.essayAnswers || {}
                };

                history.unshift(record);
                localStorage.setItem(STORAGE_KEYS.EXAM_HISTORY, JSON.stringify(history.slice(0, 30)));
                return record;
            } catch (e) {
                console.error('Gagal menyimpan riwayat ujian:', e);
                return null;
            }
        },

        getExamHistory: function () {
            try {
                const data = localStorage.getItem(STORAGE_KEYS.EXAM_HISTORY);
                return data ? JSON.parse(data) : [];
            } catch (e) {
                return [];
            }
        },

        getCompletedLevelsForSubject: function (subjectId) {
            const completed = new Set();
            this.getExamHistory().forEach((item) => {
                const matchesSubject = !subjectId || (item.subjectId || 'ips') === subjectId;
                if (matchesSubject && item.packetId) {
                    completed.add(item.packetId);
                }
            });
            return completed;
        },

        clearHistory: function () {
            try {
                localStorage.removeItem(STORAGE_KEYS.EXAM_HISTORY);
                this.renderHistoryTable('historyTableWrapper');
                if (window.App && typeof window.App.refreshDashboard === 'function') {
                    window.App.refreshDashboard();
                }
                return true;
            } catch (e) {
                return false;
            }
        },

        clearExamHistory: function () {
            return this.clearHistory();
        },

        renderHistoryTable: function (wrapperId) {
            const wrapper = document.getElementById(wrapperId);
            if (!wrapper) return;

            const history = this.getExamHistory();
            if (!history.length) {
                wrapper.innerHTML = '<p class="text-muted">Belum ada riwayat penyelesaian ujian.</p>';
                return;
            }

            const rows = history.map((item) => `
                <tr>
                    <td>${escapeHtml(item.date)}</td>
                    <td>${escapeHtml(item.studentName)} (${escapeHtml(item.studentClass)})</td>
                    <td>${escapeHtml(item.packetName)}</td>
                    <td><strong>${escapeHtml(item.score)}</strong></td>
                    <td>${escapeHtml(item.timeUsedFormatted || '-')}</td>
                </tr>
            `).join('');

            wrapper.innerHTML = `
                <table class="history-table">
                    <thead>
                        <tr>
                            <th>Tanggal</th>
                            <th>Peserta</th>
                            <th>Paket / Level</th>
                            <th>Skor</th>
                            <th>Durasi</th>
                        </tr>
                    </thead>
                    <tbody>${rows}</tbody>
                </table>
            `;
        },

        generateShareText: function (record) {
            return `🎓 *HASIL UJIAN PAS IPS KELAS 9* 🎓\n` +
                   `----------------------------------------\n` +
                   `👤 *Nama:* ${record.studentName} (${record.studentClass})\n` +
                   `📚 *Paket:* ${record.packetName}\n` +
                   `💯 *Skor Akhir:* ${record.score} / 100\n` +
                   `✅ *Benar:* ${record.correctCount} | ❌ *Salah:* ${record.wrongCount}\n` +
                   `⏱️ *Waktu Pengerjaan:* ${record.timeUsedFormatted}\n` +
                   `🏅 *Julukan:* ${record.badgeTitle}\n` +
                   `💬 "${record.badgeDesc}"\n` +
                   `----------------------------------------\n` +
                   `🔥 *Tahun Pelajaran 2026/2027 — Verified Test Result*`;
        }
    };

    window.StorageService = StorageService;
    window.StorageAnalytics = StorageService;

})(window);
