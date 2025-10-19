// ================================
// F1 AUSTIN 2025 - INTERACTIVE FEATURES
// ================================

// Countdown Timer
function updateCountdown() {
    // Race day: October 17, 2025 (assuming race starts around 2 PM local time)
    const raceDate = new Date('2025-10-17T14:00:00-05:00').getTime();

    const now = new Date().getTime();
    const distance = raceDate - now;

    if (distance < 0) {
        // Race has started or finished
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Add leading zeros
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Update countdown every second
updateCountdown();
setInterval(updateCountdown, 1000);

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll with stagger effect
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -80px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 80);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll('.schedule-day, .detail-card, .stat-item, .highlight-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1), transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(el);
});

// Add lazy loading for images
document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    img.addEventListener('load', function() {
        this.style.opacity = '1';
    });
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.4s ease';
});

// Photo Gallery - Dynamic photo loading
// You can add photos by placing them in a 'photos' folder and listing them here
const photos = [
    // Add photo filenames here like:
    // 'photos/austin2024-1.jpg',
    // 'photos/austin2024-2.jpg',
    // etc.
];

function loadGallery() {
    const gallery = document.getElementById('photoGallery');

    if (photos.length > 0) {
        // Clear placeholder
        gallery.innerHTML = '';

        photos.forEach((photo, index) => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            item.innerHTML = `
                <img src="${photo}" alt="Austin F1 2024 - Photo ${index + 1}" loading="lazy">
            `;
            gallery.appendChild(item);
        });

        // Add click event for fullscreen view
        document.querySelectorAll('.gallery-item').forEach(item => {
            item.addEventListener('click', function() {
                const img = this.querySelector('img');
                const fullscreen = document.createElement('div');
                fullscreen.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.95);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                    cursor: pointer;
                `;
                fullscreen.innerHTML = `<img src="${img.src}" style="max-width: 90%; max-height: 90%; object-fit: contain;">`;
                document.body.appendChild(fullscreen);

                fullscreen.addEventListener('click', function() {
                    document.body.removeChild(fullscreen);
                });
            });
        });
    }
}

// Load gallery on page load
loadGallery();

// Scroll indicator click handler
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
        const firstSection = document.querySelector('section:not(.hero)');
        if (firstSection) {
            firstSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
}

// Add smooth parallax effect to hero section using requestAnimationFrame
let ticking = false;
let lastScrollY = 0;

function updateParallax() {
    const scrolled = lastScrollY;
    const hero = document.querySelector('.hero-content');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = Math.max(0, 1 - (scrolled / 500));
    }
    ticking = false;
}

window.addEventListener('scroll', () => {
    lastScrollY = window.pageYOffset;

    if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
    }
}, { passive: true });

// Add dynamic racing stripe effect
function createRacingStripes() {
    const hero = document.querySelector('.hero');
    const stripe = document.createElement('div');
    stripe.style.cssText = `
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 2px;
        background: linear-gradient(90deg, transparent, var(--f1-red), transparent);
        animation: raceStripe 3s linear infinite;
    `;
    hero.appendChild(stripe);
}

// Add racing stripe animation
const style = document.createElement('style');
style.textContent = `
    @keyframes raceStripe {
        0% { left: -100%; }
        100% { left: 100%; }
    }
`;
document.head.appendChild(style);

createRacingStripes();

// Console easter egg for Bowen (since he's into coding!)
console.log('%c🏎️ AUSTIN GP 2025 🏎️', 'color: #E10600; font-size: 24px; font-weight: bold;');
console.log('%cMitch & Bowen Jacobs Father-Son Race Weekend', 'color: #FFD700; font-size: 16px;');
console.log('%cBuilt with speed and precision ⚡', 'color: #FFFFFF; font-size: 12px;');
console.log('%cLights out and away we go! 🏁', 'color: #E10600; font-size: 14px; font-weight: bold;');
