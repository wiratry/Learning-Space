/* ==========================================================================
   Storage & History Service — Portal Ujian SMP Kelas 9
   Mengelola Profil Siswa, Riwayat Penyelesaian, & Progres Level
   ========================================================================== */

(function (window) {
    'use strict';

    const KEYS = {
        STUDENT_PROFILE: 'portal_smp9_student_profile',
        EXAM_HISTORY: 'portal_smp9_exam_history'
    };

    function safeGet(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (err) {
            console.warn('Storage read error:', err);
            return fallback;
        }
    }

    function safeSet(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (err) {
            console.error('Storage write error:', err);
            return false;
        }
    }

    function escapeHtml(text) {
        if (typeof text !== 'string') return '';
        return text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    const StorageService = {
        getStudentProfile: function () {
            return safeGet(KEYS.STUDENT_PROFILE, {
                name: '',
                studentClass: '',
                absen: '',
                updatedAt: null
            });
        },

        saveStudentProfile: function (profile) {
            const clean = {
                name: String(profile.name || '').trim(),
                studentClass: String(profile.studentClass || '').trim(),
                absen: String(profile.absen || '').trim(),
                updatedAt: new Date().toISOString()
            };
            safeSet(KEYS.STUDENT_PROFILE, clean);
            return clean;
        },

        getHistory: function () {
            const list = safeGet(KEYS.EXAM_HISTORY, []);
            return Array.isArray(list) ? list : [];
        },

        addHistoryRecord: function (record) {
            const history = this.getHistory();
            const entry = {
                id: 'LOG-' + Date.now(),
                date: new Date().toLocaleString('id-ID', {
                    dateStyle: 'medium',
                    timeStyle: 'short'
                }),
                studentName: record.studentName || '-',
                studentClass: record.studentClass || '-',
                absen: record.absen || '-',
                subjectId: record.subjectId || 'ips',
                subjectName: record.subjectName || 'IPS',
                levelId: record.levelId || 'utama',
                levelLabel: record.levelLabel || 'Level PAS Utama',
                score: Number(record.score ?? 0),
                status: Number(record.score ?? 0) >= 60 ? 'Lulus / Selesai' : 'Perlu Latihan'
            };

            history.unshift(entry);
            safeSet(KEYS.EXAM_HISTORY, history.slice(0, 50));
            return entry;
        },

        clearHistory: function () {
            if (!this.getHistory().length) return;
            if (confirm('Hapus seluruh riwayat penyelesaian ujian yang tersimpan?')) {
                safeSet(KEYS.EXAM_HISTORY, []);
                this.renderHistoryTable();
                if (window.App && typeof window.App.refreshDashboard === 'function') {
                    window.App.refreshDashboard();
                }
            }
        },

        getCompletedLevelsForSubject: function (subjectId) {
            const history = this.getHistory();
            const completed = new Set();
            history.forEach((item) => {
                if (item.subjectId === subjectId) {
                    completed.add(item.levelId);
                }
            });
            return completed;
        },

        renderHistoryTable: function (containerId = 'historyTableWrapper') {
            const wrapper = document.getElementById(containerId);
            if (!wrapper) return;

            const history = this.getHistory();
            if (!history.length) {
                wrapper.innerHTML = `
                    <div class="empty-state">
                        <i class="fa-solid fa-folder-open"></i>
                        <p>Belum ada riwayat penyelesaian ujian. Pilih mata pelajaran & level untuk memulai.</p>
                    </div>`;
                return;
            }

            const rowsHtml = history.map((item) => {
                const badgeClass = item.score >= 75
                    ? 'badge-success'
                    : item.score >= 60
                        ? 'badge'
                        : 'badge-warning';

                return `
                    <tr>
                        <td>${escapeHtml(item.date)}</td>
                        <td>
                            <strong>${escapeHtml(item.studentName)}</strong><br>
                            <span style="font-size:0.76rem;color:var(--text-muted);">
                                ${escapeHtml(item.studentClass)} • Absen ${escapeHtml(item.absen)}
                            </span>
                        </td>
                        <td><strong>${escapeHtml(item.subjectName)}</strong></td>
                        <td>${escapeHtml(item.levelLabel)}</td>
                        <td><span class="badge ${badgeClass}">${escapeHtml(String(item.score))}</span></td>
                        <td><span class="badge ${item.score >= 60 ? 'badge-success' : 'badge-warning'}">${escapeHtml(item.status)}</span></td>
                    </tr>`;
            }).join('');

            wrapper.innerHTML = `
                <table class="history-table">
                    <thead>
                        <tr>
                            <th>Tanggal</th>
                            <th>Peserta</th>
                            <th>Mata Pelajaran</th>
                            <th>Level</th>
                            <th>Skor</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>${rowsHtml}</tbody>
                </table>`;
        }
    };

    window.StorageService = StorageService;

})(window);
