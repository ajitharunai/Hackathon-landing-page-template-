// ========================================
// NovaHack 2026 - Interactive Functionality
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ==================
    // Countdown Timer
    // ==================
    function initCountdown() {
        const eventDate = new Date('2026-03-14T09:00:00+05:30').getTime();
        
        function updateCountdown() {
            const now = new Date().getTime();
            const distance = eventDate - now;
            
            if (distance < 0) {
                document.getElementById('countdown').innerHTML = '<p class="text-center">Event has started!</p>';
                return;
            }
            
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            document.getElementById('days').textContent = String(days).padStart(2, '0');
            document.getElementById('hours').textContent = String(hours).padStart(2, '0');
            document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        }
        
        updateCountdown();
        setInterval(updateCountdown, 1000);
    }
    
    initCountdown();
    
    // ==================
    // Smooth Scrolling
    // ==================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or data-bs-toggle elements
            if (href === '#' || this.hasAttribute('data-bs-toggle')) {
                return;
            }
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse) {
                        bsCollapse.hide();
                    }
                }
            }
        });
    });
    
    // ==================
    // Scrollspy Active Link
    // ==================
    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        
        let current = '';
        const scrollPosition = window.pageYOffset + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();
    
    // ==================
    // Scroll Reveal Animation
    // ==================
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
    
    // ==================
    // Back to Top Button
    // ==================
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ==================
    // Dark Mode Toggle
    // ==================
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Load saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
    }
    
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        
        if (body.classList.contains('light-mode')) {
            themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
            localStorage.setItem('theme', 'light');
        } else {
            themeToggle.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
            localStorage.setItem('theme', 'dark');
        }
    });
    
    // ==================
    // Card Hover Tilt Effect
    // ==================
    const cards = document.querySelectorAll('.glass-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
    
    // ==================
    // Newsletter Form
    // ==================
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterEmail = document.getElementById('newsletterEmail');
    
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = newsletterEmail.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(email)) {
            showToast('Please enter a valid email address', 'danger');
            return;
        }
        
        // Simulate newsletter subscription
        showToast(`Thanks for subscribing! We'll keep you updated at ${email}`, 'success');
        newsletterEmail.value = '';
    });
    
    // ==================
    // Toast Notification
    // ==================
    function showToast(message, type = 'success') {
        const toastEl = document.getElementById('successToast');
        const toastBody = toastEl.querySelector('.toast-body');
        
        // Set message
        toastBody.textContent = message;
        
        // Set background color
        if (type === 'success') {
            toastEl.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        } else if (type === 'danger') {
            toastEl.style.background = 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)';
        }
        
        // Show toast
        const toast = new bootstrap.Toast(toastEl, {
            autohide: true,
            delay: 4000
        });
        toast.show();
    }
    
    // ==================
    // Add to Calendar
    // ==================
    const addToCalendarBtn = document.getElementById('addToCalendar');
    
    addToCalendarBtn.addEventListener('click', () => {
        const event = {
            title: 'NovaHack 2026 - College Tech Hackathon',
            description: 'A 36-hour college tech hackathon where makers turn ideas into real products with mentorship, prizes, and serious vibes.',
            location: 'Campus Name, City',
            startDate: '2026-03-14T09:00:00+05:30',
            endDate: '2026-03-15T21:00:00+05:30'
        };
        
        generateICS(event);
    });
    
    function generateICS(event) {
        const startDate = formatDateForICS(event.startDate);
        const endDate = formatDateForICS(event.endDate);
        
        const icsContent = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//NovaHack 2026//EN',
            'CALSCALE:GREGORIAN',
            'METHOD:PUBLISH',
            'BEGIN:VEVENT',
            `DTSTART:${startDate}`,
            `DTEND:${endDate}`,
            `SUMMARY:${event.title}`,
            `DESCRIPTION:${event.description}`,
            `LOCATION:${event.location}`,
            'STATUS:CONFIRMED',
            'SEQUENCE:0',
            'BEGIN:VALARM',
            'TRIGGER:-P1D',
            'ACTION:DISPLAY',
            'DESCRIPTION:Reminder: NovaHack 2026 starts tomorrow!',
            'END:VALARM',
            'END:VEVENT',
            'END:VCALENDAR'
        ].join('\r\n');
        
        // Create download link
        const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.download = 'novahack-2026.ics';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showToast('Calendar event downloaded! Import it to your calendar app.', 'success');
    }
    
    function formatDateForICS(dateString) {
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        
        return `${year}${month}${day}T${hours}${minutes}${seconds}`;
    }
    
    // ==================
    // Track Cards Expand Icon Rotation
    // ==================
    const trackCards = document.querySelectorAll('.track-card');
    
    trackCards.forEach(card => {
        card.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
        });
    });
    
    // ==================
    // Lazy Load Images
    // ==================
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // ==================
    // Image Fallback
    // ==================
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            this.style.background = 'linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.2))';
            this.style.minHeight = '200px';
            this.style.display = 'flex';
            this.style.alignItems = 'center';
            this.style.justifyContent = 'center';
            this.alt = this.alt || 'Image placeholder';
        });
    });
    
    // ==================
    // Gradient Border Animation
    // ==================
    const prizeCards = document.querySelectorAll('.prize-card, .track-card');
    
    prizeCards.forEach(card => {
        card.style.setProperty('--angle', '0deg');
        
        let angle = 0;
        const animateGradient = () => {
            angle = (angle + 1) % 360;
            card.style.setProperty('--angle', `${angle}deg`);
            requestAnimationFrame(animateGradient);
        };
        
        card.addEventListener('mouseenter', () => {
            requestAnimationFrame(animateGradient);
        });
    });
    
    // ==================
    // Keyboard Navigation
    // ==================
    document.addEventListener('keydown', (e) => {
        // Press 'T' to scroll to top
        if (e.key === 't' || e.key === 'T') {
            if (!e.target.matches('input, textarea')) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }
        
        // Escape key closes modals
        if (e.key === 'Escape') {
            const openModal = document.querySelector('.modal.show');
            if (openModal) {
                const bsModal = bootstrap.Modal.getInstance(openModal);
                if (bsModal) {
                    bsModal.hide();
                }
            }
        }
    });
    
    // ==================
    // Confetti Effect on Winner Card Hover
    // ==================
    const winnerCard = document.querySelector('.winner-card');
    
    if (winnerCard) {
        winnerCard.addEventListener('mouseenter', function() {
            createConfetti(this);
        });
    }
    
    function createConfetti(element) {
        const rect = element.getBoundingClientRect();
        const confettiCount = 20;
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = rect.left + rect.width / 2 + 'px';
            confetti.style.top = rect.top + rect.height / 2 + 'px';
            confetti.style.width = '8px';
            confetti.style.height = '8px';
            confetti.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            confetti.style.opacity = '1';
            confetti.style.transition = 'all 1s ease-out';
            
            document.body.appendChild(confetti);
            
            const angle = (Math.PI * 2 * i) / confettiCount;
            const velocity = 50 + Math.random() * 50;
            const deltaX = Math.cos(angle) * velocity;
            const deltaY = Math.sin(angle) * velocity;
            
            setTimeout(() => {
                confetti.style.transform = `translate(${deltaX}px, ${deltaY + 100}px)`;
                confetti.style.opacity = '0';
            }, 10);
            
            setTimeout(() => {
                confetti.remove();
            }, 1000);
        }
    }
    
    // ==================
    // Performance: Disable hover effects on scroll
    // ==================
    let scrollTimer;
    let isScrolling = false;
    
    window.addEventListener('scroll', () => {
        if (!isScrolling) {
            document.body.style.pointerEvents = 'none';
            isScrolling = true;
        }
        
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
            document.body.style.pointerEvents = 'auto';
            isScrolling = false;
        }, 100);
    });
    
    // ==================
    // Navbar Background on Scroll
    // ==================
    const navbar = document.querySelector('.glass-nav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 26, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(10, 10, 26, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });
    
    // ==================
    // Console Easter Egg
    // ==================
    console.log('%c👋 Hey there, curious developer!', 'font-size: 20px; font-weight: bold; color: #667eea;');
    console.log('%cLooking for something? Join us at NovaHack 2026 and build something amazing!', 'font-size: 14px; color: #764ba2;');
    console.log('%c🚀 Register now: https://example.com/register', 'font-size: 14px; color: #f093fb;');
    
    // ==================
    // Initialize Bootstrap Components
    // ==================
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
    
    // ==================
    // Loading Complete
    // ==================
    console.log('%c✅ NovaHack 2026 website loaded successfully!', 'font-size: 12px; color: #00f5ff;');
    
});

// ==================
// Service Worker (Optional - for offline support)
// ==================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}
