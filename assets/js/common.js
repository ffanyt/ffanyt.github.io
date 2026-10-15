// aHR0cHM6Ly9naXRodWIuY29tL2x1b3N0MjYvYWNhZGVtaWMtaG9tZXBhZ2U=
$(function () {
    $('[data-toggle="tooltip"]').tooltip();

    // Assemble the email address on the client to keep it out of the static HTML
    var emailLink = document.getElementById('email-link');
    if (emailLink) {
        var addr = emailLink.getAttribute('data-u') + '@' + emailLink.getAttribute('data-d');
        emailLink.setAttribute('href', 'mailto:' + addr);
        emailLink.querySelector('.email-text').textContent = addr;
    }

    // Light / dark toggle; without a saved choice the page follows the OS setting
    var themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            var root = document.documentElement;
            var current = root.getAttribute('data-theme') ||
                (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
            var next = current === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            try {
                localStorage.setItem('theme', next);
            } catch (e) {}
        });
    }

    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Pause autoplaying cover videos for users who prefer reduced motion
    if (reducedMotion) {
        document.querySelectorAll('video[autoplay]').forEach(function (v) {
            v.removeAttribute('autoplay');
            v.pause();
        });
    }

    // Collapsed abstracts get a "more" toggle only when they are actually clamped.
    // Runs after fonts and KaTeX have settled so the measured height is final.
    $(window).on('load', function () {
        document.querySelectorAll('.pub-abstract').forEach(function (abstract) {
            if (abstract.scrollHeight - abstract.clientHeight < 4) {
                return;
            }
            var button = document.createElement('button');
            button.type = 'button';
            button.className = 'pub-abstract-toggle';
            button.setAttribute('aria-expanded', 'false');
            button.innerHTML = '<span>More</span><i class="fas fa-chevron-down"></i>';
            button.addEventListener('click', function () {
                var expanded = abstract.classList.toggle('is-expanded');
                button.setAttribute('aria-expanded', expanded ? 'true' : 'false');
                button.querySelector('span').textContent = expanded ? 'Less' : 'More';
            });
            abstract.insertAdjacentElement('afterend', button);
        });
    });

    // Scroll reveal: fade sections and papers in as they enter the viewport
    if (!reducedMotion && 'IntersectionObserver' in window) {
        var revealEls = document.querySelectorAll('.section, .pub-year, .pub');
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
        revealEls.forEach(function (el) {
            el.classList.add('reveal');
            io.observe(el);
        });
    }
});
