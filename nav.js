/**
 * nav.js  –  Shared navigation utility for PPEER Consulting
 * Drop this file in the same folder as all HTML pages and include it
 * with: <script src="nav.js"></script>
 *
 * It does three things automatically on page load:
 *  1. Marks the current page's nav link as "active"
 *  2. Wires up the mobile hamburger menu toggle
 *  3. Provides a global navigate(href) helper for buttons
 */

(function () {
  /* ── 1. Inject Global Active Nav Styles ───────────────────────────── */
  const style = document.createElement('style');
  style.innerHTML = `
    /* Global Base Hover Line Animation */
    .nav-link {
        position: relative;
        text-decoration: none;
        transition: color 120ms ease-in-out;
    }
    .nav-link::after {
        content: '';
        position: absolute;
        width: 0;
        height: 2px;
        bottom: 0;
        left: 0;
        background-color: #1789c1;
        transition: width 120ms ease-in-out;
    }
    .nav-link:hover {
        color: #1789c1 !important;
    }
    .nav-link:hover::after {
        width: 100%;
    }
    .dark .nav-link:hover {
        color: #1789c1 !important;
    }

    /* Active Link Permanent Animation State */
    .nav-link.active-nav-link {
        color: #1789c1 !important;
    }
    .nav-link.active-nav-link::after {
        width: 100% !important;
    }
    .dark .nav-link.active-nav-link {
        color: #1789c1 !important;
    }
    
    /* Global Scroll Reveal Animations */
    .reveal {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s cubic-bezier(0.5, 0, 0, 1);
    }
    .reveal.active {
        opacity: 1;
        transform: translateY(0);
    }
    @keyframes subtle-zoom {
        0% { transform: scale(1.0); }
        100% { transform: scale(1.15); }
    }
    .hero-zoom {
        animation: subtle-zoom 25s infinite alternate ease-in-out;
    }
    
  `;
  document.head.appendChild(style);

  /* ── 2. Active nav highlight ──────────────────────────────────────── */
  let page = window.location.pathname.split('/').pop();
  if (!page || page === '') page = 'Home.html';

  document.querySelectorAll('.nav-link').forEach(function (link) {
    const dest = (link.getAttribute('href') || '').split('/').pop();
    // Use matching or includes string just to be safe if query params exist
    if (dest && page.indexOf(dest) !== -1 || (dest === 'Home.html' && page === '')) {
      link.classList.add('active-nav-link');
    }
  });

  /* ── 2. Mobile hamburger toggle ───────────────────────────────────── */
  const hamburger   = document.querySelector('button[aria-label="menu"], button.md\\:hidden');
  const mobileMenu  = document.getElementById('mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      const isOpen = mobileMenu.style.display === 'block';
      mobileMenu.style.display = isOpen ? 'none' : 'block';
    });
  }

  /* ── 3. Global navigate helper ────────────────────────────────────── */
  window.navigate = function (href) {
    window.location.href = href;
  };

  /* ── 4. Global Scroll Animations ──────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: unobserve if you only want it to fade in once per page load
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Target structural and content elements for animation across ALL pages dynamically
    const elementsToReveal = document.querySelectorAll('.card-hover, section h2, section > .container > p, section > .max-w-7xl > p, section .grid > div, .flex-wrap > span, .flex-wrap > div, .prose > p, .workflow-container');
    
    const parentGroups = new Map();
    
    elementsToReveal.forEach((el) => {
        // Ignore elements inside infinite scroll marquees or main header/footer to prevent weird layout shifts
        if(el.closest('.animate-scroll') || el.closest('header') || el.closest('footer')) return;
        
        el.classList.add('reveal');
        
        // Group by parent to calculate logical stagger delays
        const parent = el.parentElement;
        if (!parentGroups.has(parent)) {
            parentGroups.set(parent, []);
        }
        parentGroups.get(parent).push(el);
        observer.observe(el);
    });
    
    // Apply cascade stagger delay logic for grouped items (e.g. grids of cards)
    parentGroups.forEach(group => {
        if (group.length > 1) {
            group.forEach((el, index) => {
                const delay = Math.min(index * 100, 800) + 'ms';
                el.style.transitionDelay = delay;
            });
        }
    });

    // Wire up global scroll to top button
    const scrollUpBtn = document.querySelector('a[href="#"], button[aria-label="Scroll to top"]');
    if (scrollUpBtn && scrollUpBtn.closest('.absolute.bottom-8, .fixed.bottom-8')) {
        scrollUpBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
  });

})();