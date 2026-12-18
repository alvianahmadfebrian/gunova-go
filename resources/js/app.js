import { initGunovaSplashScreen } from './splash-screen.js';
import { initGunovaContactPage } from './contact-page.js';

function initFloatingNavbar() {
    const bar = document.getElementById('gunova-navbar-bar');
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const panel = document.getElementById('gunova-mobile-menu');
    const iconOpen = document.getElementById('mobile-menu-icon-open');
    const iconClose = document.getElementById('mobile-menu-icon-close');

    if (!bar) {
        return;
    }

    let isMenuOpen = false;

    const syncBarState = () => {
        const scrolled = window.scrollY > 12;
        bar.classList.toggle('gunova-nav-bar-scrolled', scrolled || isMenuOpen);
    };

    syncBarState();
    window.addEventListener('scroll', syncBarState, { passive: true });

    if (toggleBtn && panel) {
        const mobileLinks = Array.from(panel.querySelectorAll('[data-mobile-nav-link]'));

        const setMenuOpen = (open, returnFocus = false) => {
            isMenuOpen = open;
            panel.setAttribute('data-open', open ? 'true' : 'false');
            panel.setAttribute('aria-hidden', open ? 'false' : 'true');
            toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
            toggleBtn.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
            iconOpen?.classList.toggle('hidden', open);
            iconClose?.classList.toggle('hidden', !open);
            syncBarState();
            if (!open && returnFocus) {
                toggleBtn.focus();
            }
        };

        toggleBtn.addEventListener('click', () => setMenuOpen(!isMenuOpen));

        mobileLinks.forEach((link) => {
            link.addEventListener('click', () => setMenuOpen(false));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isMenuOpen) {
                setMenuOpen(false, true);
            }
        });

        document.addEventListener('pointerdown', (e) => {
            if (!isMenuOpen) {
                return;
            }
            const target = e.target;
            if (target instanceof Node && !bar.contains(target)) {
                setMenuOpen(false);
            }
        });
    }
}

function initTabGroup(tabSelector, tabAttr, panelAttr, activeClasses, inactiveClasses) {
    const tabs = document.querySelectorAll(tabSelector);
    if (!tabs.length) {
        return;
    }

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const targetKey = tab.getAttribute(tabAttr);
            const panels = document.querySelectorAll(`[${panelAttr}]`);

            tabs.forEach((t) => {
                t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
                activeClasses.forEach((cls) => t.classList.toggle(cls, t === tab));
                inactiveClasses.forEach((cls) => t.classList.toggle(cls, t !== tab));
            });

            panels.forEach((panel) => {
                const matches = panel.getAttribute(panelAttr) === targetKey;
                panel.classList.toggle('hidden', !matches);
                panel.classList.toggle('block', matches);
            });
        });
    });
}

function initFormLoadingStates() {
    const forms = document.querySelectorAll('[data-loading-form]');
    forms.forEach((form) => {
        form.addEventListener('submit', () => {
            const btn = form.querySelector('[data-submit-btn]');
            if (btn) {
                btn.setAttribute('disabled', 'disabled');
                btn.classList.add('opacity-75', 'cursor-wait');
                btn.textContent = 'Memproses...';
            }
        });
    });
}

function initGunovaFooter() {
    const svg = document.querySelector('[data-hover-footer-svg]');
    if (!svg) {
        return;
    }

    const mask = svg.querySelector('#gunovaBladeRevealMask');
    const ghost = svg.querySelector('[data-hover-ghost]');
    const reveal = svg.querySelector('[data-hover-reveal]');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    svg.addEventListener('mouseenter', () => {
        if (ghost) {
            ghost.style.opacity = '0.75';
        }
        if (reveal && !reduceMotion) {
            reveal.style.opacity = '1';
        }
    });

    svg.addEventListener('mouseleave', () => {
        if (ghost) {
            ghost.style.opacity = '0';
        }
        if (reveal) {
            reveal.style.opacity = '0';
        }
    });

    svg.addEventListener('mousemove', (e) => {
        if (!mask || reduceMotion) {
            return;
        }
        const rect = svg.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) {
            return;
        }
        const cx = ((e.clientX - rect.left) / rect.width) * 100;
        const cy = ((e.clientY - rect.top) / rect.height) * 100;
        mask.setAttribute('cx', `${cx}%`);
        mask.setAttribute('cy', `${cy}%`);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initGunovaSplashScreen();
    initFloatingNavbar();
    initGunovaFooter();
    initGunovaContactPage();
    initTabGroup(
        '.hero-preview-tab',
        'data-hero-tab',
        'data-hero-panel',
        ['bg-navy', 'text-white', 'border-navy'],
        ['bg-white', 'text-slate-dark', 'border-border-hairline']
    );
    initTabGroup(
        '.gallery-thumb-btn',
        'data-gallery-tab',
        'data-gallery-panel',
        ['border-blue-electric', 'bg-blue-electric/5', 'text-navy'],
        ['border-border-hairline', 'bg-surface-soft/50', 'text-slate-dark']
    );
    initFormLoadingStates();
});
