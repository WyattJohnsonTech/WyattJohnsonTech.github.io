// Wyatt Johnson Portfolio — Client Interactivity Manager
(function () {
    'use strict';

    // ─── Portfolio Category Filter ────────────────────────────────
    function initPortfolioFilter() {
        var buttons = document.querySelectorAll('.portfolio-filter-btn');
        var cards = document.querySelectorAll('[data-project-card="true"]');
        if (!buttons.length || !cards.length) return;

        buttons.forEach(function (btn) {
            if (btn.dataset.bound) return;
            btn.dataset.bound = 'true';

            btn.addEventListener('click', function () {
                var selected = this.getAttribute('data-cat');
                buttons.forEach(function (b) {
                    b.classList.remove('border-brand-accent', 'bg-brand-accent/10', 'text-brand-accent', '!text-brand-accent');
                    b.classList.add('border-brand-line', 'bg-brand-card', 'text-slate-300');
                    b.setAttribute('aria-pressed', 'false');
                });
                this.classList.remove('border-brand-line', 'bg-brand-card', 'text-slate-300');
                this.classList.add('border-brand-accent', 'bg-brand-accent/10', 'text-brand-accent');
                this.setAttribute('aria-pressed', 'true');

                cards.forEach(function (card) {
                    var cardCat = card.getAttribute('data-category');
                    if (selected === 'All' || cardCat === selected) {
                        card.style.display = '';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // ─── Mobile Navigation Menu ───────────────────────────────────
    function initMobileNav() {
        var toggle = document.getElementById('nav-toggle');
        var label = document.getElementById('nav-toggle-btn');
        if (!toggle) return;

        if (label && !label.dataset.bound) {
            label.dataset.bound = 'true';
            label.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggle.checked = !toggle.checked;
                    toggle.dispatchEvent(new Event('change'));
                }
            });
        }

        if (!toggle.dataset.bound) {
            toggle.dataset.bound = 'true';
            toggle.addEventListener('change', function () {
                if (label) {
                    label.setAttribute('aria-expanded', this.checked ? 'true' : 'false');
                }
            });
        }

        var mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenu && !mobileMenu.dataset.bound) {
            mobileMenu.dataset.bound = 'true';
            mobileMenu.addEventListener('click', function (e) {
                if (e.target.tagName === 'A') {
                    toggle.checked = false;
                    if (label) label.setAttribute('aria-expanded', 'false');
                }
            });
        }
    }

    // ─── Modal Keyboard & Accessibility Handlers ──────────────────
    function syncModalState(checkbox) {
        var id = checkbox.id;
        var trigger = document.querySelector('label[for="' + id + '"][aria-haspopup="dialog"]');
        if (trigger) {
            trigger.setAttribute('aria-expanded', checkbox.checked ? 'true' : 'false');
        }
        var anyOpen = document.querySelectorAll('input[type="checkbox"][id^="project-"]:checked').length > 0;
        document.body.style.overflow = anyOpen ? 'hidden' : '';

        if (checkbox.checked) {
            var modal = document.getElementById('modal-' + id);
            if (modal) {
                var closeBtn = modal.querySelector('label[aria-label="Close dialog"]');
                if (closeBtn) {
                    setTimeout(function () { closeBtn.focus(); }, 20);
                }
            }
        } else if (trigger) {
            trigger.focus();
        }
    }

    function initModalKeyHandlers() {
        var modalLabels = document.querySelectorAll('label[role="button"][tabindex="0"]');
        modalLabels.forEach(function (lbl) {
            if (lbl.dataset.boundKey) return;
            lbl.dataset.boundKey = 'true';
            lbl.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    lbl.click();
                }
            });
        });

        var modalCheckboxes = document.querySelectorAll('input[type="checkbox"][id^="project-"]');
        modalCheckboxes.forEach(function (cb) {
            if (cb.dataset.boundModal) return;
            cb.dataset.boundModal = 'true';
            cb.addEventListener('change', function () {
                syncModalState(this);
            });
        });
    }

    // ─── Global Keydown Shortcuts ─────────────────────────────────
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            var openModals = document.querySelectorAll('input[type="checkbox"][id^="project-"]:checked');
            openModals.forEach(function (cb) {
                cb.checked = false;
                syncModalState(cb);
            });

            var navToggle = document.getElementById('nav-toggle');
            if (navToggle && navToggle.checked) {
                navToggle.checked = false;
                var navLabel = document.getElementById('nav-toggle-btn');
                if (navLabel) navLabel.setAttribute('aria-expanded', 'false');
            }
        }
    });

    // ─── Lifecycle Coordinator ────────────────────────────────────
    function initAll() {
        initPortfolioFilter();
        initMobileNav();
        initModalKeyHandlers();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAll);
    } else {
        initAll();
    }
})();
