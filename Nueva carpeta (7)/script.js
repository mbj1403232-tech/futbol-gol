/**
 * Futbol Gol - Core Functionality
 * Version: 1.1
 */

const FutbolGol = {
    init() {
        this.mobileMenu();
        this.setupCountdown();
        this.scrollSpy();
        console.log("Futbol Gol Engine Started...");
    },

    // Toggle para menú móvil
    mobileMenu() {
        const toggle = document.getElementById('mobile-menu');
        const nav = document.getElementById('nav-links');
        
        if (toggle && nav) {
            toggle.addEventListener('click', () => {
                nav.classList.toggle('active');
                const icon = toggle.querySelector('i');
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            });
        }
    },

    // Contador regresivo preciso
    setupCountdown() {
        const countdownEl = document.getElementById('countdown');
        // Fecha objetivo: Próximo domingo a las 20:00
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + (7 - targetDate.getDay()) % 7);
        targetDate.setHours(20, 0, 0, 0);

        const update = () => {
            const now = new Date().getTime();
            const diff = targetDate - now;

            const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((diff % (1000 * 60)) / 1000);

            if (countdownEl) {
                countdownEl.innerText = `${h.toString().padStart(2, '0')}h ${m.toString().padStart(2, '0')}m ${s.toString().padStart(2, '0')}s`;
            }
        };

        setInterval(update, 1000);
        update();
    },

    // Resaltar menú según la posición del scroll
    scrollSpy() {
        window.addEventListener('scroll', () => {
            const sections = document.querySelectorAll('section');
            const navItems = document.querySelectorAll('.nav-item');
            
            let current = "";
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (pageYOffset >= sectionTop - 100) current = section.getAttribute('id');
            });

            navItems.forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('href').includes(current)) item.classList.add('active');
            });
        });
    }
};

// Iniciar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => FutbolGol.init());