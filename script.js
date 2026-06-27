/* ==========================================
   SECOND BLOSSOM — INTERACTIVE ENGINE v2
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. DYNAMIC NAVIGATION
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 60) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 2. MOBILE OVERLAY MENU
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenu.classList.toggle('is-active');
            document.body.classList.toggle('no-scroll');
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenu.classList.remove('is-active');
                document.body.classList.remove('no-scroll');
            });
        });
    }

    // 3. SCROLL REVEAL
    const revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        revealEls.forEach(el => observer.observe(el));
    }

    // 4. PROGRESS BAR ANIMATION
    const progressFills = document.querySelectorAll('.progress-fill');
    if (progressFills.length > 0) {
        const barObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const fill = entry.target;
                    const target = fill.style.width;
                    fill.style.width = '0%';
                    setTimeout(() => {
                        fill.style.width = target;
                    }, 300);
                    barObserver.unobserve(fill);
                }
            });
        }, { threshold: 0.5 });

        progressFills.forEach(fill => barObserver.observe(fill));
    }

    // 5. COUNTER ANIMATION (stats)
    const statNumbers = document.querySelectorAll('.stat-item h3, .po-stat strong');
    if (statNumbers.length > 0) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const text = el.textContent;
                    const num = parseFloat(text.replace(/[^0-9.]/g, ''));
                    if (!isNaN(num) && num > 0) {
                        animateCounter(el, num, text);
                    }
                    counterObserver.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach(el => counterObserver.observe(el));
    }

    function animateCounter(el, target, originalText) {
        const duration = 1800;
        const start = performance.now();
        const suffix = originalText.replace(/[\d,\.]/g, '');
        const isDecimal = target % 1 !== 0;

        const update = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = eased * target;
            el.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString()) + suffix;
            if (progress < 1) requestAnimationFrame(update);
        };

        requestAnimationFrame(update);
    }

    // 6. DONATION AMOUNT SELECTOR
    const amtButtons = document.querySelectorAll('.amt-btn');
    const impactDisplay = document.getElementById('impact-display');
    const donateBtn = document.getElementById('donate-btn');
    const customInput = document.getElementById('custom-amount');

    const impactMessages = {
        '5': '📚 $5 — Provides one week of educational materials for a program participant.',
        '10': '💡 $10 — Covers one month of utilities support for a tiny home resident.',
        '20': '🎓 $20 — Funds one vocational training session in our Path Forward program.',
        '50': '🛋️ $50 — Purchases furniture essentials for one newly completed tiny home.',
        '100': '🏠 $100 — Sponsors one month of full residential support for a woman in crisis.',
        '500': '🌟 $500+ — Contributes to tiny home construction — your name on a home plaque.',
    };

    let selectedAmount = 50;

    function updateDonation(amount, label) {
        selectedAmount = amount;
        if (donateBtn) donateBtn.textContent = `Donate $${label} Securely →`;
        if (impactDisplay && impactMessages[String(amount)]) {
            impactDisplay.innerHTML = `<p>🌸 ${impactMessages[String(amount)]}</p>`;
        }
    }

    amtButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            amtButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            if (customInput) customInput.value = '';
            const amount = this.dataset.amount || this.textContent.replace('$', '').replace('+', '');
            updateDonation(parseInt(amount), this.textContent.replace('$', ''));
        });
    });

    if (customInput) {
        customInput.addEventListener('input', function () {
            const val = parseInt(this.value);
            if (val > 0) {
                amtButtons.forEach(b => b.classList.remove('active'));
                selectedAmount = val;
                if (donateBtn) donateBtn.textContent = `Donate $${val} Securely →`;
                if (impactDisplay) {
                    impactDisplay.innerHTML = `<p>🌸 Your custom gift of <strong>$${val}</strong> will be directed where it's needed most.</p>`;
                }
            }
        });
    }

    // 7. FREQUENCY TOGGLE
    const freqBtns = document.querySelectorAll('.freq-btn');
    freqBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            freqBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const isMonthly = this.dataset.freq === 'monthly';
            if (donateBtn) {
                const amountLabel = isMonthly ? `$${selectedAmount}/mo` : `$${selectedAmount}`;
                donateBtn.textContent = `Donate ${amountLabel} Securely →`;
            }
        });
    });

    // 8. DONATE BUTTON
    if (donateBtn) {
        donateBtn.addEventListener('click', function () {
            this.textContent = '✓ Redirecting to Secure Checkout...';
            this.style.background = 'var(--accent)';
            setTimeout(() => {
                this.textContent = `Donate $${selectedAmount} Securely →`;
                this.style.background = '';
            }, 2500);
        });
    }

    // 9. SMOOTH ANCHOR SCROLLING
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target && navbar) {
                const offset = target.getBoundingClientRect().top + window.pageYOffset - navbar.offsetHeight;
                window.scrollTo({ top: offset, behavior: 'smooth' });
            }
        });
    });

    // 10. PARALLAX HERO HINT FADE
    window.addEventListener('scroll', () => {
        const hint = document.querySelector('.hero-scroll-hint');
        if (hint) {
            hint.style.opacity = Math.max(0, 1 - window.scrollY / 300);
        }
    });

});
