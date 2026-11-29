/* ==========================================================================
   Main Dashboard Controller — Portal Ujian SMP Kelas 9
   Mengatur Navigasi, Kartu 6 Mata Pelajaran (3x2), Level Tree Muncul Saat Dipilih, & Riwayat
   ========================================================================== */

(function (window, document) {
    'use strict';

    const state = {
        selectedSubjectId: null,
        selectedLevelId: null,
        hasSelectedSubject: false
    };

    const els = {};

    function cacheAppElements() {
        els.subjectsGrid = document.getElementById('subjectsGrid');
        els.levelTreeSection = document.getElementById('levelTreeSection');
        els.currentSubjectTitle = document.getElementById('currentSubjectTitle');
        els.currentSubjectDesc = document.getElementById('currentSubjectDesc');
        els.subjectProgressTag = document.getElementById('subjectProgressTag');
        els.levelNodesWrapper = document.getElementById('levelNodesWrapper');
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

    function getSubjectById(subjectId) {
        const list = window.SUBJECTS_CONFIG || [];
        if (!subjectId) return list[0] || null;
        return list.find((s) => s.id === subjectId) || list[0] || null;
    }

    function renderSubjectsGrid() {
        if (!els.subjectsGrid) return;
        const subjects = window.SUBJECTS_CONFIG || [];

        els.subjectsGrid.innerHTML = subjects.map((subj) => {
            const isActive = state.hasSelectedSubject && subj.id === state.selectedSubjectId;
            const statusBadge = subj.kisiReady
                ? '<span class="badge badge-success"><i class="fa-solid fa-circle-check"></i> Kisi-Kisi Siap</span>'
                : '<span class="badge badge-warning"><i class="fa-solid fa-hourglass-half"></i> Menunggu Kisi-Kisi</span>';

            return `
                <div class="subject-card ${isActive ? 'active' : ''}"
                     style="--card-accent:${escapeHtml(subj.accentColor)};--card-accent-soft:${escapeHtml(subj.accentColor)}20;"
                     onclick="App.selectSubject('${escapeHtml(subj.id)}')">
                    <div class="subject-icon-box">
                        <i class="${escapeHtml(subj.icon)}"></i>
                    </div>
                    <div class="subject-meta">
                        <h4>${escapeHtml(subj.name)}</h4>
                        <p>${escapeHtml(subj.fullName)}</p>
                        <div class="mt-2">${statusBadge}</div>
                    </div>
                </div>`;
        }).join('');
    }

    function renderLevelTree() {
        if (!els.levelTreeSection || !els.levelNodesWrapper) return;

        if (!state.hasSelectedSubject || !state.selectedSubjectId) {
            els.levelTreeSection.style.display = 'none';
            els.levelNodesWrapper.innerHTML = '';
            return;
        }

        const subject = getSubjectById(state.selectedSubjectId);
        if (!subject) return;

        els.levelTreeSection.style.display = '';

        const completedSet = window.StorageService.getCompletedLevelsForSubject(subject.id);
        const totalLevels = subject.levels.length;
        const completedCount = subject.levels.filter((lvl) => completedSet.has(lvl.id)).length;

        if (els.currentSubjectTitle) {
            els.currentSubjectTitle.textContent = `Map Level — ${subject.fullName}`;
        }
        if (els.currentSubjectDesc) {
            els.currentSubjectDesc.textContent = subject.description;
        }
        if (els.subjectProgressTag) {
            els.subjectProgressTag.innerHTML = `
                <i class="fa-solid fa-trophy"></i> Progres: ${completedCount} / ${totalLevels} Level Selesai`;
        }

        els.levelNodesWrapper.innerHTML = subject.levels.map((lvl, index) => {
            const isDone = completedSet.has(lvl.id);
            const isSelected = lvl.id === state.selectedLevelId;
            const stepNum = index + 1;

            return `
                <div class="level-node-card ${isDone ? 'completed' : ''}"
                     style="${isSelected && !isDone ? 'border-color:var(--brand-primary);' : ''}"
                     onclick="App.handleLevelClick('${escapeHtml(subject.id)}', '${escapeHtml(lvl.id)}')">
                    <span class="badge" style="margin-bottom:0.65rem;">Step ${stepNum}</span>
                    <div class="level-node-icon">
                        <i class="${escapeHtml(lvl.icon)}"></i>
                    </div>
                    <h5>${escapeHtml(lvl.label)}</h5>
                    <span>${escapeHtml(lvl.tier)}</span>
                    <div class="mt-2">
                        ${isDone
                            ? '<span class="badge badge-success"><i class="fa-solid fa-check"></i> Selesai</span>'
                            : '<span class="badge"><i class="fa-solid fa-play"></i> Mulai Level</span>'}
                    </div>
                </div>`;
        }).join('');
    }

    const App = {
        init: function () {
            cacheAppElements();
            window.AuthService.init();
            this.refreshDashboard();
        },

        navigateTo: function (viewName) {
            if (viewName === 'dashboard') {
                this.refreshDashboard();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        },

        selectSubject: function (subjectId) {
            cacheAppElements();
            const subject = getSubjectById(subjectId);
            if (!subject) return;

            state.hasSelectedSubject = true;
            state.selectedSubjectId = subject.id;
            state.selectedLevelId = (subject.levels[0] && subject.levels[0].id) || 'utama';
            this.refreshDashboard();

            if (els.levelTreeSection) {
                els.levelTreeSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        },

        handleLevelClick: function (subjectId, levelId) {
            const student = window.AuthService.getActiveStudent();
            if (!student) {
                alert('Silakan lengkapi identitas siswa (Nama, Kelas, No. Absen) terlebih dahulu.');
                window.AuthService.openLoginModal();
                return;
            }

            const subject = getSubjectById(subjectId);
            if (!subject) return;
            const levelObj = subject.levels.find((l) => l.id === levelId) || subject.levels[0];
            state.hasSelectedSubject = true;
            state.selectedSubjectId = subject.id;
            state.selectedLevelId = levelObj.id;

            if (!subject.kisiReady) {
                alert(
                    `Mata pelajaran ${subject.fullName} (${levelObj.label}) sedang menunggu kisi-kisi resmi.\n` +
                    `Setelah kisi-kisi dikirimkan, bank soal dan sesi ujian untuk ${subject.name} akan otomatis aktif.`
                );
                this.refreshDashboard();
                return;
            }

            if (subject.id === 'ips' && window.QUIZ_DATA && window.QUIZ_DATA.PACKETS) {
                const packet = window.QUIZ_DATA.PACKETS[levelObj.id] || window.QUIZ_DATA.PACKETS.utama;
                const qCount = packet && Array.isArray(packet.questions) ? packet.questions.length : 45;
                alert(
                    `Siap memulai ${subject.name} — ${levelObj.label}\n` +
                    `Peserta: ${student.name} (${student.studentClass} | Absen ${student.absen})\n` +
                    `Paket: ${packet ? packet.name : levelObj.label} (${qCount} soal).`
                );
            }
        },

        refreshDashboard: function () {
            cacheAppElements();
            renderSubjectsGrid();
            renderLevelTree();
            window.StorageService.renderHistoryTable('historyTableWrapper');
        }
    };

    window.App = App;
    document.addEventListener('DOMContentLoaded', () => App.init());

})(window, document);
