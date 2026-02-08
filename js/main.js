(function () {
    'use strict';

    // ─── Header scroll shadow ───
    const header = document.getElementById('site-header');
    if (header) {
        window.addEventListener('scroll', function () {
            header.classList.toggle('shadow-md', window.scrollY > 10);
        }, { passive: true });
    }

    // ─── Mobile menu toggle ───
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', function () {
            const isOpen = !mobileMenu.classList.contains('hidden');
            mobileMenu.classList.toggle('hidden');
            mobileToggle.setAttribute('aria-expanded', !isOpen);
            mobileToggle.querySelector('.menu-open-icon').classList.toggle('hidden', !isOpen);
            mobileToggle.querySelector('.menu-close-icon').classList.toggle('hidden', isOpen);
        });
    }

    // ─── Mobile dropdown toggles ───
    document.querySelectorAll('[data-mobile-dropdown] > button').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var content = this.nextElementSibling;
            var isOpen = !content.classList.contains('hidden');
            content.classList.toggle('hidden');
            this.setAttribute('aria-expanded', !isOpen);
            this.querySelector('svg').style.transform = isOpen ? '' : 'rotate(180deg)';
        });
    });

    // ─── Desktop dropdown menus ───
    document.querySelectorAll('[data-dropdown]').forEach(function (dropdown) {
        var btn = dropdown.querySelector('button');
        var menu = dropdown.querySelector('.dropdown-menu');
        var timeout;

        function open() {
            clearTimeout(timeout);
            menu.classList.remove('opacity-0', 'invisible', 'translate-y-1');
            menu.classList.add('opacity-100', 'visible', 'translate-y-0');
            btn.setAttribute('aria-expanded', 'true');
            btn.querySelector('svg').style.transform = 'rotate(180deg)';
        }

        function close() {
            timeout = setTimeout(function () {
                menu.classList.add('opacity-0', 'invisible', 'translate-y-1');
                menu.classList.remove('opacity-100', 'visible', 'translate-y-0');
                btn.setAttribute('aria-expanded', 'false');
                btn.querySelector('svg').style.transform = '';
            }, 150);
        }

        dropdown.addEventListener('mouseenter', open);
        dropdown.addEventListener('mouseleave', close);
        btn.addEventListener('focus', open);
        menu.addEventListener('focusin', function () { clearTimeout(timeout); });
        menu.addEventListener('focusout', close);

        btn.addEventListener('click', function (e) {
            e.preventDefault();
            var isOpen = btn.getAttribute('aria-expanded') === 'true';
            if (isOpen) { close(); } else { open(); }
        });
    });

    // ─── Close dropdowns on Escape ───
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('[data-dropdown]').forEach(function (dropdown) {
                var menu = dropdown.querySelector('.dropdown-menu');
                var btn = dropdown.querySelector('button');
                menu.classList.add('opacity-0', 'invisible', 'translate-y-1');
                menu.classList.remove('opacity-100', 'visible', 'translate-y-0');
                btn.setAttribute('aria-expanded', 'false');
                btn.querySelector('svg').style.transform = '';
            });
        }
    });

    // ─── Active nav state ───
    var currentPath = window.location.pathname;
    document.querySelectorAll('.nav-link').forEach(function (link) {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('text-brand-pink');
        }
    });

    // ─── Smooth scroll for anchor links ───
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ─── Close mobile menu on resize to desktop ───
    window.addEventListener('resize', function () {
        if (window.innerWidth >= 1024 && mobileMenu && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            mobileToggle.setAttribute('aria-expanded', 'false');
            mobileToggle.querySelector('.menu-open-icon').classList.remove('hidden');
            mobileToggle.querySelector('.menu-close-icon').classList.add('hidden');
        }
    }, { passive: true });
})();
