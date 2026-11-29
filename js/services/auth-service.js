/* ==========================================================================
   Auth & Student Profile Service — Portal Ujian SMP Kelas 9
   Mengelola Identitas Siswa (Nama, Kelas, No. Absen) & Sinkronisasi Header
   ========================================================================== */

(function (window, document) {
    'use strict';

    const els = {};

    function cacheAuthElements() {
        els.modalAuth = document.getElementById('modalAuth');
        els.formAuth = document.getElementById('formStudentAuth');
        els.inputName = document.getElementById('inputStudentName');
        els.inputClass = document.getElementById('inputStudentClass');
        els.inputAbsen = document.getElementById('inputStudentAbsen');
        els.avatarInitials = document.getElementById('avatarInitials');
        els.displayName = document.getElementById('displayStudentName');
        els.displayMeta = document.getElementById('displayStudentMeta');
    }

    function computeInitials(name) {
        const cleaned = String(name || '').trim();
        if (!cleaned) return 'S';
        const parts = cleaned.split(/\s+/).filter(Boolean);
        if (parts.length === 1) {
            return parts[0].slice(0, 2).toUpperCase();
        }
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }

    const AuthService = {
        init: function () {
            cacheAuthElements();
            const profile = window.StorageService.getStudentProfile();
            this.renderProfileHeader(profile);

            if (!profile.name || !profile.studentClass || !profile.absen) {
                this.openLoginModal(profile);
            }
        },

        renderProfileHeader: function (profile) {
            if (!els.displayName || !els.displayMeta || !els.avatarInitials) return;

            const hasName = Boolean(profile && profile.name);
            const hasClass = Boolean(profile && profile.studentClass);
            const hasAbsen = Boolean(profile && profile.absen);

            els.avatarInitials.textContent = hasName ? computeInitials(profile.name) : 'S';
            els.displayName.textContent = hasName ? profile.name : 'Siswa Belum Login';
            els.displayMeta.textContent = (hasClass || hasAbsen)
                ? `Kelas ${profile.studentClass || '--'} | No. Absen ${profile.absen || '--'}`
                : 'Kelas -- | No. Absen --';
        },

        openLoginModal: function (prefillProfile) {
            cacheAuthElements();
            const current = prefillProfile || window.StorageService.getStudentProfile();
            if (els.inputName) els.inputName.value = current.name || '';
            if (els.inputClass) els.inputClass.value = current.studentClass || '';
            if (els.inputAbsen) els.inputAbsen.value = current.absen || '';

            if (els.modalAuth) {
                els.modalAuth.classList.add('show');
                setTimeout(() => {
                    if (els.inputName) els.inputName.focus();
                }, 80);
            }
        },

        closeLoginModal: function () {
            if (els.modalAuth) {
                els.modalAuth.classList.remove('show');
            }
        },

        handleLogin: function (event) {
            if (event) event.preventDefault();
            cacheAuthElements();

            const name = (els.inputName ? els.inputName.value : '').trim();
            const studentClass = (els.inputClass ? els.inputClass.value : '').trim();
            const absenRaw = (els.inputAbsen ? els.inputAbsen.value : '').trim();
            const absenNum = Number(absenRaw);

            if (!name) {
                alert('Silakan isi Nama Lengkap siswa terlebih dahulu.');
                if (els.inputName) els.inputName.focus();
                return;
            }

            if (!studentClass) {
                alert('Silakan isi Kelas siswa (contoh: IX-A).');
                if (els.inputClass) els.inputClass.focus();
                return;
            }

            if (!absenRaw || Number.isNaN(absenNum) || absenNum < 1 || absenNum > 50) {
                alert('Silakan masukkan No. Absen yang valid (1–50).');
                if (els.inputAbsen) els.inputAbsen.focus();
                return;
            }

            const saved = window.StorageService.saveStudentProfile({
                name,
                studentClass,
                absen: String(absenNum)
            });

            this.renderProfileHeader(saved);
            this.closeLoginModal();

            if (window.App && typeof window.App.refreshDashboard === 'function') {
                window.App.refreshDashboard();
            }
        },

        getActiveStudent: function () {
            const profile = window.StorageService.getStudentProfile();
            if (!profile.name || !profile.studentClass || !profile.absen) {
                return null;
            }
            return profile;
        }
    };

    window.AuthService = AuthService;

})(window, document);
