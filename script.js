'use strict';

/* --------------------------------------------------------------------------
   Configuration & Static Data
   -------------------------------------------------------------------------- */
const TYPEWRITER_CONFIG = {
    text: 'The most powerful art is that of learning.',
    initialDelay: 800,
    typeSpeed: 60,
    deleteSpeed: 30,
    endPause: 3000,
    startPause: 500,
};

const MATH_QUESTIONS = [
    {
        q: 'What is the derivative of \\( f(x) = x^3 - 4x + 7 \\) with respect to \\( x \\)?',
        options: ['\\( 3x^2 - 4 \\)', '\\( 3x^2 + 4 \\)', '\\( x^2 - 4 \\)', '\\( 3x^3 - 4 \\)'],
        answer: 0,
    },
    {
        q: 'Which property dictates that \\( \\det(A \\cdot B) = \\det(A) \\cdot \\det(B) \\)?',
        options: ['Additive property', 'Multiplicative property', 'Invertibility rule', 'Linear combination'],
        answer: 1,
    },
    {
        q: 'What is the sum of the roots of \\( x^2 - 7x + 12 = 0 \\)?',
        options: ['-7', '12', '7', '-12'],
        answer: 2,
    },
    {
        q: 'Evaluate the integral \\( \\int_0^1 3x^2 \\,dx \\)',
        options: ['1', '3', '\\( \\frac{1}{3} \\)', '0'],
        answer: 0,
    },
    {
        q: 'What is the value of \\( \\log_2(32) \\)?',
        options: ['4', '5', '6', '8'],
        answer: 1,
    },
    {
        q: 'What is the exact value of \\( \\sin(30^\\circ) \\)?',
        options: ['\\( \\frac{1}{2} \\)', '\\( \\frac{\\sqrt{2}}{2} \\)', '\\( \\frac{\\sqrt{3}}{2} \\)', '1'],
        answer: 0,
    },
    {
        q: "How many different ways can you arrange the letters in the word 'MATH'?",
        options: ['12', '16', '24', '256'],
        answer: 2,
    },
    {
        q: 'What is the area of a circle with a diameter of 10?',
        options: ['\\( 10\\pi \\)', '\\( 20\\pi \\)', '\\( 25\\pi \\)', '\\( 100\\pi \\)'],
        answer: 2,
    },
    {
        q: 'Simplify the expression \\( \\frac{x^5 \\cdot x^3}{x^2} \\).',
        options: ['\\( x^6 \\)', '\\( x^5 \\)', '\\( x^{15} \\)', '\\( x^4 \\)'],
        answer: 0,
    },
    {
        q: 'What is the y-intercept of the line given by the equation \\( 3x - 2y = 12 \\)?',
        options: ['-6', '6', '-4', '4'],
        answer: 0,
    },
];

const HOME_SYNC_CONFIGS = [
    {
        containerId: 'home-course-grid',
        sourceUrl: '/teaching/index.html',
        itemSelector: '.course-item',
        limit: 6,
        linkHref: '/teaching/',
        linkLabel: 'View All Courses &rarr;',
        errorMessage: 'Failed to load courses. Please visit the Teaching page.',
    },
    {
        containerId: 'home-blog-grid',
        sourceUrl: '/blog/index.html',
        itemSelector: '.blog-item',
        limit: 3,
        linkHref: '/blog/',
        linkLabel: 'Read Article &rarr;',
        errorMessage: 'Failed to load articles. Please visit the Blog page.',
    },
];

const SOCIAL_LINKS = [
    { href: 'https://linkedin.com/in/salimstnl', label: 'LinkedIn', icon: 'fab fa-linkedin-in' },
    { href: 'https://github.com/salimstnl', label: 'GitHub', icon: 'fab fa-github' },
    { href: 'https://youtube.com/@salimstnl', label: 'YouTube', icon: 'fab fa-youtube' },
    { href: 'https://instagram.com/salimstnl', label: 'Instagram', icon: 'fab fa-instagram' },
    { href: 'https://tiktok.com/@salimstnl', label: 'TikTok', icon: 'fab fa-tiktok' },
    { href: 'https://x.com/salimstnl', label: 'X (Twitter)', icon: 'fab fa-x-twitter' },
    { href: 'https://discord.gg/crkmpnsUzm', label: 'Vitademy Discord', icon: 'fab fa-discord' },
    { href: 'mailto:stanley.salim@hotmail.com', label: 'Email', icon: 'fas fa-envelope' },
];

const NAV_CONFIG = {
    logoSrc: '/images/logo.png',
    logoAlt: 'Stanley Salim Logo',
    links: [
        { href: '/', label: 'Home' },
        { href: '/teaching/', label: 'Teaching' },
        { href: '/blog/', label: 'Blog' },
        { href: '/publication/', label: 'Publication' },
        { href: '/about/', label: 'About' },
    ],
};

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */
function renderMath(text) {
    if (typeof katex !== 'undefined' && text.includes('\\(')) {
        return text.replace(/\\\((.*?)\\\)/g, (_, expression) =>
            katex.renderToString(expression, { throwOnError: false })
        );
    }
    return text;
}

function normalizePath(pathname) {
    const withoutIndex = pathname.replace(/\/index\.html$/i, '/');
    return withoutIndex.endsWith('/') ? withoutIndex : `${withoutIndex}/`;
}

/* --------------------------------------------------------------------------
   Typewriter Title Animation
   -------------------------------------------------------------------------- */
function initTypewriter() {
    const typeWriterEl = document.getElementById('typewriter');
    if (!typeWriterEl) return;

    const { text, initialDelay, typeSpeed, deleteSpeed, endPause, startPause } = TYPEWRITER_CONFIG;
    const textNode = document.createTextNode('');
    const cursorEl = document.createElement('span');
    cursorEl.className = 'typed-cursor';
    cursorEl.textContent = '|';
    typeWriterEl.replaceChildren(textNode, cursorEl);

    let isDeleting = false;
    let charIndex = 0;

    function tick() {
        textNode.textContent = text.slice(0, charIndex);

        let delay;
        if (!isDeleting && charIndex < text.length) {
            charIndex++;
            delay = typeSpeed;
        } else if (isDeleting && charIndex > 0) {
            charIndex--;
            delay = deleteSpeed;
        } else {
            isDeleting = !isDeleting;
            delay = isDeleting ? endPause : startPause;
        }

        setTimeout(tick, delay);
    }

    setTimeout(tick, initialDelay);
}

/* --------------------------------------------------------------------------
   Glowing Timeline Scroll Effect
   -------------------------------------------------------------------------- */
function initTimelineGlow() {
    const timeline = document.getElementById('timeline');
    if (!timeline) return;

    let ticking = false;

    function updateGlow() {
        const rect = timeline.getBoundingClientRect();
        if (rect.height > 0) {
            const rawProgress = ((window.innerHeight * 0.7 - rect.top) / rect.height) * 100;
            const clampedProgress = Math.max(0, Math.min(100, rawProgress));
            timeline.style.setProperty('--scroll-glow', `${clampedProgress}%`);
        }
        ticking = false;
    }

    window.addEventListener(
        'scroll',
        () => {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(updateGlow);
            }
        },
        { passive: true }
    );

    updateGlow();
}

/* --------------------------------------------------------------------------
   Shared Navbar
   -------------------------------------------------------------------------- */
function initNavbar() {
    const navEl = document.getElementById('site-nav');
    if (!navEl) return;

    // Ensure the mobile drawer overlay sits directly before <nav> on every page
    if (!document.getElementById('navOverlay')) {
        const overlay = document.createElement('div');
        overlay.className = 'nav-overlay';
        overlay.id = 'navOverlay';
        navEl.before(overlay);
    }

    const currentPath = normalizePath(window.location.pathname);

    const linksHtml = NAV_CONFIG.links
        .map(({ href, label }) => {
            const isActive = href === '/'
                ? currentPath === '/'
                : currentPath.startsWith(href);
            const activeAttrs = isActive ? ' class="active" aria-current="page"' : '';
            return `<a href="${href}"${activeAttrs}>${label}</a>`;
        })
        .join('\n                ');

    navEl.innerHTML = `
        <div class="nav-content">
            <a href="/" class="logo">
                <img src="${NAV_CONFIG.logoSrc}" alt="${NAV_CONFIG.logoAlt}" class="nav-logo-img">
            </a>

            <div class="nav-links" id="navLinks">
                <button class="nav-close-btn" id="navCloseBtn" aria-label="Close menu">&times;</button>
                ${linksHtml}
            </div>

            <button class="hamburger" id="hamburgerBtn" aria-label="Open menu" aria-controls="navLinks" aria-expanded="false">
                <i class="fas fa-bars"></i>
            </button>
        </div>
    `;
}

/* --------------------------------------------------------------------------
   Mobile Drawer Navigation
   -------------------------------------------------------------------------- */
function initMobileNav() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navCloseBtn = document.getElementById('navCloseBtn');
    const navLinks = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');

    if (!navLinks) return;

    function setMenuOpen(isOpen) {
        navLinks.classList.toggle('active', isOpen);
        navOverlay?.classList.toggle('active', isOpen);
        hamburgerBtn?.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    hamburgerBtn?.addEventListener('click', () => setMenuOpen(true));
    navCloseBtn?.addEventListener('click', () => setMenuOpen(false));
    navOverlay?.addEventListener('click', () => setMenuOpen(false));

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navLinks.classList.contains('active')) {
            setMenuOpen(false);
        }
    });
}

/* --------------------------------------------------------------------------
   Hero Section Spotlight Carousel
   -------------------------------------------------------------------------- */
function initCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');

    if (slides.length === 0) return;

    let currentSlide = 0;

    function showSlide(index) {
        currentSlide = ((index % slides.length) + slides.length) % slides.length;
        slides.forEach((slide, i) => slide.classList.toggle('active', i === currentSlide));
        dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
    }

    nextBtn?.addEventListener('click', () => showSlide(currentSlide + 1));
    prevBtn?.addEventListener('click', () => showSlide(currentSlide - 1));

    dots.forEach((dot) => {
        dot.addEventListener('click', () => {
            const slideIndex = Number.parseInt(dot.dataset.slide, 10);
            if (!Number.isNaN(slideIndex)) {
                showSlide(slideIndex);
            }
        });
    });
}

/* --------------------------------------------------------------------------
   "Math of the Day" Generator (KaTeX Rendering)
   -------------------------------------------------------------------------- */
function initMathOfTheDay() {
    const questionTextEl = document.getElementById('mathQuestionText');
    const optionsGridEl = document.getElementById('mathOptionsGrid');
    const feedbackEl = document.getElementById('mathFeedback');

    if (!questionTextEl || !optionsGridEl) return;

    const selectedQ = MATH_QUESTIONS[Math.floor(Math.random() * MATH_QUESTIONS.length)];
    questionTextEl.innerHTML = renderMath(selectedQ.q);

    const fragment = document.createDocumentFragment();
    const buttons = [];

    selectedQ.options.forEach((optText, index) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'opt-btn';
        btn.innerHTML = renderMath(optText);

        btn.addEventListener('click', () => {
            buttons.forEach((button) => {
                button.disabled = true;
            });

            const isCorrect = index === selectedQ.answer;
            if (isCorrect) {
                btn.classList.add('correct');
            } else {
                btn.classList.add('wrong');
                buttons[selectedQ.answer]?.classList.add('correct');
            }

            if (feedbackEl) {
                feedbackEl.textContent = isCorrect ? 'Correct!' : 'Incorrect!';
                feedbackEl.style.color = isCorrect ? 'var(--correct)' : 'var(--wrong)';
            }
        });

        buttons.push(btn);
        fragment.appendChild(btn);
    });

    optionsGridEl.replaceChildren(fragment);
}

/* --------------------------------------------------------------------------
   Homepage Automatic Card Sync (Courses & Blogs)
   -------------------------------------------------------------------------- */
async function syncCardsToHome({
    containerId,
    sourceUrl,
    itemSelector,
    limit,
    linkHref,
    linkLabel,
    errorMessage,
}) {
    const container = document.getElementById(containerId);
    if (!container) return;

    try {
        const response = await fetch(sourceUrl);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status} while fetching ${sourceUrl}`);
        }

        const htmlText = await response.text();
        const doc = new DOMParser().parseFromString(htmlText, 'text/html');
        const items = Array.from(doc.querySelectorAll(itemSelector)).slice(0, limit);

        const fragment = document.createDocumentFragment();

        items.forEach((item) => {
            const card = document.importNode(item, true);
            const btn = card.querySelector('button');

            if (btn) {
                const link = document.createElement('a');
                link.className = btn.className;
                link.href = linkHref;
                link.innerHTML = linkLabel;
                link.style.textDecoration = 'none';
                link.style.display = 'inline-block';
                link.style.textAlign = 'center';
                btn.replaceWith(link);
            }

            fragment.appendChild(card);
        });

        container.replaceChildren(fragment);
    } catch (error) {
        console.error(`Failed to sync cards from ${sourceUrl}:`, error);
        container.innerHTML = `<p style="text-align: center; color: var(--wrong); grid-column: 1 / -1;">${errorMessage}</p>`;
    }
}

function initHomeSync() {
    HOME_SYNC_CONFIGS.forEach((config) => {
        syncCardsToHome(config);
    });
}

/* --------------------------------------------------------------------------
   Shared Footer
   -------------------------------------------------------------------------- */
function initFooter() {
    const footerEl = document.getElementById('site-footer');
    if (!footerEl) return;

    const currentYear = new Date().getFullYear();
    const linksHtml = SOCIAL_LINKS.map(({ href, label, icon }) => {
        const externalAttrs = href.startsWith('http')
            ? ' target="_blank" rel="noopener noreferrer"'
            : '';
        return `<a href="${href}"${externalAttrs} aria-label="${label}"><i class="${icon}"></i></a>`;
    }).join('\n                ');

    footerEl.innerHTML = `
        <div class="container footer-content">
            <p class="copyright">&copy; ${currentYear} Stanley Salim. All rights reserved.</p>
            <div class="social-links">
                ${linksHtml}
            </div>
        </div>
    `;
}

/* --------------------------------------------------------------------------
   Entry Point
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initMobileNav();
    initTypewriter();
    initTimelineGlow();
    initCarousel();
    initMathOfTheDay();
    initHomeSync();
    initFooter();
});
