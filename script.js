/* ══════════════════════════════════════════════
   RESISTIR É EXISTIR — script.js
   Animações, contadores e scroll interativo
   ══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    /* ── 1. Reveal on Scroll (IntersectionObserver) ── */
    const revealEls = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
                    setTimeout(() => el.classList.add('visible'), delay);
                    revealObserver.unobserve(el);
                }
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(el => revealObserver.observe(el));


    /* ── 2. Animated Number Counter ── */
    const statNums = document.querySelectorAll('.stat-card__num[data-target]');

    const formatNum = (n) => {
        if (n >= 1_000_000) return (n / 1_000_000).toFixed(2).replace('.', ',') + ' mi';
        if (n >= 1_000) return n.toLocaleString('pt-BR');
        return n.toString();
    };

    const animateCounter = (el) => {
        const target = parseInt(el.dataset.target);
        const duration = 1800;
        const start = performance.now();

        const tick = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);
            el.textContent = formatNum(current);

            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = formatNum(target);
        };

        requestAnimationFrame(tick);
    };

    const counterObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    statNums.forEach(el => counterObserver.observe(el));


    /* ── 3. Progress Bar Animation ── */
    const barras = document.querySelectorAll('.barra-fill');

    const barObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseFloat(el.dataset.width);
                    el.style.width = target + '%';
                    barObserver.unobserve(el);
                }
            });
        },
        { threshold: 0.3 }
    );

    barras.forEach(el => barObserver.observe(el));


    /* ── 4. Active Side Nav based on Scroll ── */
    const sections = document.querySelectorAll('section[id], header[id], footer[id]');
    const navLinks = document.querySelectorAll('.side-nav a');

    const updateNav = () => {
        let current = '';
        sections.forEach(section => {
            const top = section.getBoundingClientRect().top;
            if (top <= window.innerHeight * 0.4) {
                current = section.id;
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();


    /* ── 5. Smooth scroll for anchor links ── */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });


    /* ── 6. Parallax subtle on Hero ── */
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            if (scrollY < window.innerHeight * 1.5) {
                const heroContent = hero.querySelector('.hero__content');
                if (heroContent) {
                    heroContent.style.transform = `translateY(${scrollY * 0.25}px)`;
                    heroContent.style.opacity = 1 - scrollY / (window.innerHeight * 0.85);
                }
            }
        }, { passive: true });
    }

});