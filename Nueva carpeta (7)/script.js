/**
 * FutbolGol - Elite Football Hub
 * Core Engine v2.0
 */

const FutbolGol = {

    init() {
        this.mobileMenu();
        this.searchBar();
        this.setupCountdown();
        this.scrollSpy();
        this.scrollHeader();
        this.scrollTopBtn();
        this.matchFilters();
        this.animateOnScroll();
        this.liveScoreUpdater();
        this.tickerDuplicate();
        console.log('%cFutbolGol Engine v2.0 Started', 'color:#22c55e;font-weight:bold;font-size:14px;');
    },

    // ── Mobile Menu ──────────────────────────────────────────
    mobileMenu() {
        const toggle = document.getElementById('mobile-menu');
        const nav    = document.getElementById('nav-links');
        if (!toggle || !nav) return;

        toggle.addEventListener('click', () => {
            const open = nav.classList.toggle('active');
            const icon = toggle.querySelector('i');
            icon.className = open ? 'fas fa-times' : 'fas fa-bars';
            document.body.style.overflow = open ? 'hidden' : '';
        });

        // Close on nav link click
        nav.querySelectorAll('.nav-item').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                toggle.querySelector('i').className = 'fas fa-bars';
                document.body.style.overflow = '';
            });
        });
    },

    // ── Search Bar ───────────────────────────────────────────
    searchBar() {
        const toggleBtn = document.getElementById('search-toggle');
        const bar       = document.getElementById('search-bar');
        const closeBtn  = document.getElementById('search-close');
        const input     = document.getElementById('search-input');
        if (!toggleBtn || !bar) return;

        toggleBtn.addEventListener('click', () => {
            bar.classList.toggle('open');
            if (bar.classList.contains('open')) input?.focus();
        });

        closeBtn?.addEventListener('click', () => {
            bar.classList.remove('open');
        });

        // Close on Escape
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') bar.classList.remove('open');
        });
    },

    // ── Countdown to next El Clásico ─────────────────────────
    setupCountdown() {
        const el = document.getElementById('countdown');
        if (!el) return;

        // Target: Saturday May 31 2025 at 21:00
        const target = new Date('2025-05-31T21:00:00');

        const update = () => {
            const diff = target - Date.now();
            if (diff <= 0) { el.textContent = '¡EN VIVO!'; return; }

            const d = Math.floor(diff / 86400000);
            const h = Math.floor((diff % 86400000) / 3600000);
            const m = Math.floor((diff % 3600000) / 60000);
            const s = Math.floor((diff % 60000) / 1000);

            if (d > 0) {
                el.textContent = `${d}d ${pad(h)}h ${pad(m)}m`;
            } else {
                el.textContent = `${pad(h)}h ${pad(m)}m ${pad(s)}s`;
            }
        };

        const pad = n => String(n).padStart(2, '0');
        setInterval(update, 1000);
        update();
    },

    // ── Scroll Spy ───────────────────────────────────────────
    scrollSpy() {
        const sections = document.querySelectorAll('section[id]');
        const navItems = document.querySelectorAll('.nav-item');

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navItems.forEach(item => {
                        item.classList.toggle('active', item.getAttribute('href') === `#${id}`);
                    });
                }
            });
        }, { rootMargin: '-40% 0px -55% 0px' });

        sections.forEach(s => observer.observe(s));
    },

    // ── Header Scroll Effect ─────────────────────────────────
    scrollHeader() {
        const header = document.getElementById('main-header');
        if (!header) return;
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 50);
        }, { passive: true });
    },

    // ── Scroll To Top Button ─────────────────────────────────
    scrollTopBtn() {
        const btn = document.getElementById('scroll-top');
        if (!btn) return;

        window.addEventListener('scroll', () => {
            btn.classList.toggle('visible', window.scrollY > 400);
        }, { passive: true });

        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    },

    // ── Match Filters ────────────────────────────────────────
    matchFilters() {
        const filterBtns = document.querySelectorAll('#partidos .filter-btn');
        const matchItems = document.querySelectorAll('.match-item');
        if (!filterBtns.length) return;

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.dataset.filter;
                matchItems.forEach(item => {
                    if (filter === 'all' || item.dataset.league === filter) {
                        item.classList.remove('hidden');
                        item.style.animation = 'fadeIn 0.3s ease';
                    } else {
                        item.classList.add('hidden');
                    }
                });
            });
        });
    },

    // ── Animate on Scroll ────────────────────────────────────
    animateOnScroll() {
        const targets = document.querySelectorAll(
            '.news-card, .live-card, .video-card, .team-shield, .stat-card, .match-item'
        );

        const observer = new IntersectionObserver(entries => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, i * 60);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        targets.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(24px)';
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(el);
        });
    },

    // ── Live Score Updater (Simulation) ──────────────────────
    liveScoreUpdater() {
        // Simulate minute counter for live matches
        const liveMinutes = document.querySelectorAll('.live-time.blink');
        liveMinutes.forEach(el => {
            let min = parseInt(el.textContent) || 45;
            setInterval(() => {
                if (min < 90) {
                    min++;
                    el.textContent = `${min}'`;
                }
            }, 60000); // update every real minute
        });
    },

    // ── Ticker Duplicate for seamless loop ───────────────────
    tickerDuplicate() {
        const content = document.querySelector('.ticker-content');
        if (!content) return;
        // Clone content for seamless infinite scroll
        const clone = content.cloneNode(true);
        content.parentNode.appendChild(clone);
    }
};

// ── Fade-in keyframe via JS ───────────────────────────────────
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to   { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

// ── Boot ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => FutbolGol.init());
