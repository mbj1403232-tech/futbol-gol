/**
 * FutbolGol - Elite Football Hub
 * JavaScript Core - Version 2.0
 */

const FutbolGol = {

    init() {
        this.loader();
        this.mobileMenu();
        this.searchBar();
        this.setupCountdown();
        this.scrollSpy();
        this.scrollHeader();
        this.backToTop();
        this.filterTabs();
        this.animateCounters();
        this.createParticles();
        this.newsletter();
        this.liveScoreUpdate();
        console.log('%cFutbolGol Engine v2.0 Started', 'color: #22c55e; font-weight: bold; font-size: 14px;');
    },

    // ─── LOADER ───────────────────────────────────────────────────────────────
    loader() {
        const loader = document.getElementById('loader');
        if (!loader) return;
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('hidden');
                document.body.style.overflow = '';
            }, 800);
        });
        document.body.style.overflow = 'hidden';
    },

    // ─── MOBILE MENU ──────────────────────────────────────────────────────────
    mobileMenu() {
        const toggle = document.getElementById('mobile-menu');
        const nav = document.getElementById('nav-links');
        if (!toggle || !nav) return;

        toggle.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('active');
            const icon = toggle.querySelector('i');
            icon.className = isOpen ? 'fas fa-times' : 'fas fa-bars';
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        // Close on nav link click
        nav.querySelectorAll('.nav-item').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                toggle.querySelector('i').className = 'fas fa-bars';
                document.body.style.overflow = '';
            });
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && !toggle.contains(e.target)) {
                nav.classList.remove('active');
                toggle.querySelector('i').className = 'fas fa-bars';
                document.body.style.overflow = '';
            }
        });
    },

    // ─── SEARCH BAR ───────────────────────────────────────────────────────────
    searchBar() {
        const toggle = document.getElementById('search-toggle');
        const bar = document.getElementById('search-bar');
        const close = document.getElementById('search-close');
        const input = document.getElementById('search-input');
        if (!toggle || !bar) return;

        toggle.addEventListener('click', () => {
            bar.classList.toggle('open');
            if (bar.classList.contains('open') && input) {
                setTimeout(() => input.focus(), 300);
            }
        });

        if (close) {
            close.addEventListener('click', () => {
                bar.classList.remove('open');
                if (input) input.value = '';
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                bar.classList.remove('open');
                if (input) input.value = '';
            }
        });
    },

    // ─── COUNTDOWN ────────────────────────────────────────────────────────────
    setupCountdown() {
        const el = document.getElementById('countdown');
        if (!el) return;

        // Next Saturday at 20:00
        const getTarget = () => {
            const now = new Date();
            const target = new Date();
            const day = now.getDay();
            const daysUntilSat = (6 - day + 7) % 7 || 7;
            target.setDate(now.getDate() + daysUntilSat);
            target.setHours(20, 0, 0, 0);
            return target;
        };

        const target = getTarget();

        const update = () => {
            const diff = target - Date.now();
            if (diff <= 0) {
                el.textContent = '¡EN VIVO!';
                return;
            }
            const d = Math.floor(diff / 86400000);
            const h = Math.floor((diff % 86400000) / 3600000);
            const m = Math.floor((diff % 3600000) / 60000);
            const s = Math.floor((diff % 60000) / 1000);

            if (d > 0) {
                el.textContent = `${d}d ${String(h).padStart(2,'0')}h ${String(m).padStart(2,'0')}m`;
            } else {
                el.textContent = `${String(h).padStart(2,'0')}h ${String(m).padStart(2,'0')}m ${String(s).padStart(2,'0')}s`;
            }
        };

        setInterval(update, 1000);
        update();
    },

    // ─── SCROLL SPY ───────────────────────────────────────────────────────────
    scrollSpy() {
        const sections = document.querySelectorAll('section[id]');
        const navItems = document.querySelectorAll('.nav-item');

        const observer = new IntersectionObserver((entries) => {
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

    // ─── SCROLL HEADER ────────────────────────────────────────────────────────
    scrollHeader() {
        const header = document.getElementById('main-header');
        if (!header) return;
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 50);
        }, { passive: true });
    },

    // ─── BACK TO TOP ──────────────────────────────────────────────────────────
    backToTop() {
        const btn = document.getElementById('back-to-top');
        if (!btn) return;

        window.addEventListener('scroll', () => {
            btn.classList.toggle('visible', window.scrollY > 400);
        }, { passive: true });

        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    },

    // ─── FILTER TABS ──────────────────────────────────────────────────────────
    filterTabs() {
        // Fixtures filter
        const fixturesTabs = document.querySelectorAll('#partidos .filter-tab');
        const fixtures = document.querySelectorAll('.fixture-item');

        fixturesTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                fixturesTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                const filter = tab.dataset.filter;
                fixtures.forEach(item => {
                    const show = filter === 'all' || item.dataset.league === filter;
                    item.style.display = show ? '' : 'none';
                    if (show) {
                        item.style.animation = 'fadeInUp 0.4s ease forwards';
                    }
                });
            });
        });
    },

    // ─── ANIMATE COUNTERS ─────────────────────────────────────────────────────
    animateCounters() {
        const counters = document.querySelectorAll('.stat-num[data-target]');
        if (!counters.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.dataset.target);
                    const duration = 2000;
                    const step = target / (duration / 16);
                    let current = 0;

                    const timer = setInterval(() => {
                        current += step;
                        if (current >= target) {
                            el.textContent = target.toLocaleString();
                            clearInterval(timer);
                        } else {
                            el.textContent = Math.floor(current).toLocaleString();
                        }
                    }, 16);

                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(c => observer.observe(c));
    },

    // ─── PARTICLES ────────────────────────────────────────────────────────────
    createParticles() {
        const container = document.getElementById('particles');
        if (!container) return;

        const count = 20;
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.style.cssText = `
                left: ${Math.random() * 100}%;
                width: ${Math.random() * 4 + 2}px;
                height: ${Math.random() * 4 + 2}px;
                animation-duration: ${Math.random() * 15 + 10}s;
                animation-delay: ${Math.random() * 10}s;
                opacity: ${Math.random() * 0.5 + 0.1};
            `;
            container.appendChild(p);
        }
    },

    // ─── NEWSLETTER ───────────────────────────────────────────────────────────
    newsletter() {
        const form = document.getElementById('newsletter-form');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input[type="email"]');
            const btn = form.querySelector('button');
            const email = input.value;

            if (!email) return;

            btn.textContent = '¡Suscrito!';
            btn.style.background = '#16a34a';
            input.value = '';

            setTimeout(() => {
                btn.textContent = 'Suscribirme';
                btn.style.background = '';
            }, 3000);
        });
    },

    // ─── LIVE SCORE SIMULATION ────────────────────────────────────────────────
    liveScoreUpdate() {
        const scoreEls = document.querySelectorAll('.score-num');
        if (!scoreEls.length) return;

        // Subtle score flash animation to simulate live updates
        setInterval(() => {
            const randomCard = document.querySelectorAll('.live-card');
            if (!randomCard.length) return;
            const card = randomCard[Math.floor(Math.random() * randomCard.length)];
            const scores = card.querySelectorAll('.score-num');
            scores.forEach(s => {
                s.style.transition = 'color 0.3s';
                s.style.color = '#fff';
                setTimeout(() => { s.style.color = ''; }, 300);
            });
        }, 8000);
    }
};

// ─── INIT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => FutbolGol.init());
