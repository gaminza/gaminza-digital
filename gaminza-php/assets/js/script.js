// Initialize AOS (Animate on Scroll)
AOS.init({
    duration: 1000,
    easing: 'ease-in-out',
    once: true,
    mirror: false
});

// Initialize Lucide Icons
lucide.createIcons();

// Initialize International Phone Input
const phoneInput = document.querySelector("#phone");
if (phoneInput) {
    const langToCountry = {
        'pt': 'br',
        'en': 'us',
        'es': 'es',
        'de': 'de',
        'ar': 'sa',
        'fr': 'fr',
        'it': 'it',
        'ru': 'ru',
        'zh': 'cn'
    };
    const defaultCountry = langToCountry[window.t.lang] || 'us';

    window.iti = window.intlTelInput(phoneInput, {
        initialCountry: defaultCountry,
        separateDialCode: true,
        preferredCountries: ["br", "us", "pt", "es"],
        utilsScript: "https://cdn.jsdelivr.net/npm/intl-tel-input@18.2.1/build/js/utils.js",
    });
}



// Copy Email Function
window.copyEmail = function (btn) {
    const emailStr = document.getElementById('email-text').innerText;

    function showFeedback() {
        const originalIcon = btn.innerHTML;
        btn.innerHTML = '<i data-lucide="check" class="w-4 h-4 text-primary"></i>';
        if (window.lucide) lucide.createIcons();

        setTimeout(() => {
            btn.innerHTML = originalIcon;
            if (window.lucide) lucide.createIcons();
        }, 2000);
    }

    function fallbackCopy(text) {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        textArea.style.top = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            const successful = document.execCommand('copy');
            if (successful) showFeedback();
        } catch (err) {
            console.error('Fallback copy failed', err);
        }
        document.body.removeChild(textArea);
    }

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(emailStr)
            .then(showFeedback)
            .catch(() => fallbackCopy(emailStr));
    } else {
        fallbackCopy(emailStr);
    }
};


// Header behavior on scroll
const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('backdrop-blur-xl', 'mt-4');
        header.classList.remove('mt-10');
    } else {
        header.classList.remove('backdrop-blur-xl', 'mt-4');
        header.classList.add('mt-10');
    }
});

// Premium Card Mouse Tracking Effect
document.querySelectorAll('.premium-card').forEach(card => {
    card.onmousemove = e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    };
});

// Mobile menu toggle functionality
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu on link click
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Contact Form Submission Handling
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnContent = submitBtn.innerHTML;

        // Loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<div class="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-black"></div><span class="text-black">${window.t.form_sending}</span>`;
        if (window.lucide) lucide.createIcons();

        const formData = new FormData(contactForm);

        // Get the phone with country code from intl-tel-input
        if (window.iti) {
            formData.set('phone', window.iti.getNumber());
        }

        try {
            const response = await fetch('send_form.php', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            formMessage.classList.remove('hidden', 'bg-red-500/20', 'text-red-400', 'bg-primary/20', 'text-primary');

            if (result.success) {
                formMessage.classList.add('bg-primary/20', 'text-primary');
                formMessage.innerHTML = `<i data-lucide="check-circle" class="inline-block w-4 h-4 mr-2"></i> ${result.message}`;
                contactForm.reset();
            } else {
                formMessage.classList.add('bg-red-500/20', 'text-red-400');
                formMessage.innerHTML = `<i data-lucide="alert-circle" class="inline-block w-4 h-4 mr-2"></i> ${result.message}`;
            }
        } catch (error) {
            formMessage.classList.remove('hidden');
            formMessage.classList.add('bg-red-500/20', 'text-red-400');
            formMessage.innerHTML = `<i data-lucide="alert-circle" class="inline-block w-4 h-4 mr-2"></i> ${window.t.form_error_connection}`;
        } finally {
            formMessage.classList.remove('hidden');
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnContent;
            if (window.lucide) lucide.createIcons();

            setTimeout(() => {
                formMessage.classList.add('hidden');
            }, 8000);
        }
    });
}

// Reveal Text Animation
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal-text').forEach(el => observer.observe(el));

// Portfolio Auto-scroll for Mobile (Removed for Marquee implementation)
/*
let autoScrollInterval;
const portfolioGrid = document.getElementById('portfolio-grid');
...
*/

// Language Switching Function
window.setLanguage = function (lang) {
    document.cookie = "lang=" + lang + "; path=/; max-age=" + (365 * 24 * 60 * 60);
    window.location.reload();
};
