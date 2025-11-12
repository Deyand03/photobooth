document.addEventListener('DOMContentLoaded', function () {

    // --- 1. Fungsi Toggle Menu Mobile ---
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    menuToggle.addEventListener('click', function () {
        // Toggle class 'hidden'
        mobileMenu.classList.toggle('hidden');
    });

    // --- 2. Fungsi Smooth Scrolling (JavaScript) ---
    // Ini akan menangani semua link di dalam nav-link, termasuk yang di mobile
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            // Cek jika href benar-benar sebuah anchor
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault(); // Mencegah lompatan standar

                const targetId = href;
                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    // Kalkulasi posisi scroll
                    // Kita kurangi tinggi navbar agar header tidak menutupi judul bagian
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }

                // Menutup menu mobile jika diklik (hanya jika mobile menu terbuka)
                if (!mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    });

    // --- 3. Fungsi Scrollspy (Menyorot Navigasi saat Scroll) ---
    const sections = document.querySelectorAll('section[id]');
    const allNavLinks = document.querySelectorAll('nav a.nav-link'); // Ambil link di desktop nav
    const allMobileNavLinks = document.querySelectorAll('#mobile-menu a.nav-link'); // Ambil link di mobile nav

    function changeActiveLink() {
        let index = sections.length;
        const headerHeight = document.querySelector('header').offsetHeight;

        while (--index && window.scrollY + headerHeight + 50 < sections[index].offsetTop) { }

        // Hapus 'active' dari semua link dulu
        allNavLinks.forEach((link) => link.classList.remove('active'));
        allMobileNavLinks.forEach((link) => link.classList.remove('active'));

        // Cari link yang sesuai dengan section saat ini
        const activeSectionId = sections[index] ? sections[index].id : 'beranda';

        // Tambahkan 'active' ke link yang matching
        allNavLinks.forEach((link) => {
            if (link.getAttribute('href') === '#' + activeSectionId) {
                link.classList.add('active');
            }
        });

        allMobileNavLinks.forEach((link) => {
            if (link.getAttribute('href') === '#' + activeSectionId) {
                link.classList.add('active');
            }
        });
    }

    // Panggil fungsi saat load dan saat scroll
    changeActiveLink();
    window.addEventListener('scroll', changeActiveLink);

});