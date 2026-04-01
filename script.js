// ============================================
// HABITARE VALLES - JavaScript v2
// ============================================
document.addEventListener('DOMContentLoaded', () => {

    // ---- Mobile Menu ----
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('open');
    });
    nav.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => nav.classList.remove('open'));
    });

    // ---- Hero Video ----
    const heroVideo = document.getElementById('heroVideo');
    const hero = document.querySelector('.hero');
    if (heroVideo) {
        heroVideo.addEventListener('canplaythrough', () => hero.classList.add('video-loaded'));
        if (heroVideo.readyState >= 4) hero.classList.add('video-loaded');
    }

    // ---- Parallax on scroll ----
    window.addEventListener('scroll', () => {
        if (heroVideo && window.scrollY < window.innerHeight) {
            heroVideo.style.transform = `scale(1.1) translateY(${window.scrollY * 0.35}px)`;
        }
    });

    // ---- Header scroll ----
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });

    // ---- Active nav on scroll ----
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
            }
        });
    }, { rootMargin: '-20% 0px -80% 0px' });
    sections.forEach(s => navObserver.observe(s));

    // ---- Search tabs (with sell panel toggle) ----
    const searchForm = document.querySelector('.search-form');
    const sellPanel = document.getElementById('sellPanel');

    document.querySelectorAll('.search-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.search-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const tabType = tab.dataset.tab;
            if (tabType === 'vender') {
                if (searchForm) searchForm.style.display = 'none';
                if (sellPanel) { sellPanel.style.display = 'block'; sellPanel.classList.add('active'); }
            } else {
                if (searchForm) searchForm.style.display = '';
                if (sellPanel) { sellPanel.style.display = 'none'; sellPanel.classList.remove('active'); }
            }
        });
    });

    // ---- Property filter ----
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            document.querySelectorAll('.property-card').forEach(card => {
                const show = filter === 'todos' || card.dataset.type === filter;
                card.style.display = show ? '' : 'none';
                if (show) card.style.animation = 'fadeInUp 0.4s ease forwards';
            });
        });
    });

    // ---- Counter animation ----
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target);
                const start = performance.now();
                const duration = 2000;
                const animate = (now) => {
                    const progress = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.floor(eased * target);
                    if (progress < 1) requestAnimationFrame(animate);
                    else el.textContent = target;
                };
                requestAnimationFrame(animate);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    document.querySelectorAll('.stat-number').forEach(n => counterObserver.observe(n));

    // ---- Journey toggle (Compra / Alquiler) ----
    document.querySelectorAll('.journey-toggle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.journey-toggle-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.querySelectorAll('.journey-timeline').forEach(t => t.classList.remove('active'));
            const target = document.getElementById(`journey-${btn.dataset.journey}`);
            if (target) target.classList.add('active');
        });
    });

    // ---- Mortgage Calculator ----
    const calcPrice = document.getElementById('calcPrice');
    const calcSavings = document.getElementById('calcSavings');
    const calcYears = document.getElementById('calcYears');
    const calcRate = document.getElementById('calcRate');

    function formatNum(n) {
        return n.toLocaleString('es-ES');
    }

    function updateCalc() {
        if (!calcPrice) return;
        const price = parseInt(calcPrice.value);
        const savings = parseInt(calcSavings.value);
        const years = parseInt(calcYears.value);
        const rate = parseFloat(calcRate.value);

        document.getElementById('calcPriceVal').textContent = formatNum(price) + ' \u20AC';
        document.getElementById('calcSavingsVal').textContent = formatNum(savings) + ' \u20AC';
        document.getElementById('calcYearsVal').textContent = years + ' anos';
        document.getElementById('calcRateVal').textContent = rate.toFixed(1) + '%';

        const taxes = Math.round(price * 0.12);
        const mortgage = Math.max(price - savings, 0);
        const totalNeeded = savings + taxes;

        const monthlyRate = rate / 100 / 12;
        const numPayments = years * 12;
        let monthly;
        if (monthlyRate === 0) {
            monthly = mortgage / numPayments;
        } else {
            monthly = mortgage * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
        }

        document.getElementById('calcMonthly').textContent = formatNum(Math.round(monthly)) + ' \u20AC/mes';
        document.getElementById('calcMortgage').textContent = formatNum(mortgage) + ' \u20AC';
        document.getElementById('calcTaxes').textContent = '~' + formatNum(taxes) + ' \u20AC';
        document.getElementById('calcTotal').textContent = formatNum(totalNeeded) + ' \u20AC';
    }

    if (calcPrice) {
        [calcPrice, calcSavings, calcYears, calcRate].forEach(el => {
            el.addEventListener('input', updateCalc);
        });
        updateCalc();
    }

    // ---- Home Staging Sliders ----
    function initStagingSlider(sliderId, handleId) {
        const slider = document.getElementById(sliderId);
        const handle = document.getElementById(handleId);
        if (!slider || !handle) return;

        const before = slider.querySelector('.staging-before');
        let isDragging = false;

        function updatePosition(x) {
            const rect = slider.getBoundingClientRect();
            let pos = (x - rect.left) / rect.width;
            pos = Math.max(0.05, Math.min(0.95, pos));
            before.style.width = (pos * 100) + '%';
            handle.style.left = (pos * 100) + '%';
        }

        handle.addEventListener('mousedown', (e) => { isDragging = true; e.preventDefault(); });
        slider.addEventListener('mousedown', (e) => {
            isDragging = true;
            updatePosition(e.clientX);
        });
        window.addEventListener('mousemove', (e) => { if (isDragging) updatePosition(e.clientX); });
        window.addEventListener('mouseup', () => { isDragging = false; });

        // Touch support
        handle.addEventListener('touchstart', (e) => { isDragging = true; e.preventDefault(); });
        slider.addEventListener('touchstart', (e) => {
            isDragging = true;
            updatePosition(e.touches[0].clientX);
        });
        window.addEventListener('touchmove', (e) => { if (isDragging) updatePosition(e.touches[0].clientX); });
        window.addEventListener('touchend', () => { isDragging = false; });
    }

    initStagingSlider('stagingSlider1', 'stagingHandle1');
    initStagingSlider('stagingSlider2', 'stagingHandle2');
    initStagingSlider('reformaSlider1', 'reformaHandle1');
    initStagingSlider('reformaSlider2', 'reformaHandle2');

    // ---- Fade In Animation ----
    const fadeEls = document.querySelectorAll(
        '.service-card, .property-card, .testimonial-card, .journey-step, .blog-card, .staging-step-item, .transparency-item, .sold-card, .sell-col, .reforma-benefit'
    );
    fadeEls.forEach(el => el.classList.add('fade-in'));
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const parent = entry.target.parentElement;
                const siblings = parent.querySelectorAll('.fade-in');
                let delay = 0;
                siblings.forEach(s => {
                    if (s.getBoundingClientRect().top < window.innerHeight) {
                        setTimeout(() => s.classList.add('visible'), delay);
                        delay += 80;
                    }
                });
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    fadeEls.forEach(el => fadeObserver.observe(el));

    // ---- Back to Top ----
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('visible', window.scrollY > 500);
    });
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ---- Favorites ----
    document.querySelectorAll('.property-fav').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            btn.innerHTML = btn.innerHTML.includes('9825') ? '&#9829;' : '&#9825;';
            btn.classList.toggle('favorited');
        });
    });

    // ---- Property card click -> detail page ----
    document.querySelectorAll('.property-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', (e) => {
            if (e.target.closest('.property-fav') || e.target.closest('.btn')) return;
            const refEl = card.querySelector('.property-ref');
            if (refEl) {
                const ref = refEl.textContent.replace('Ref: ', '').trim();
                window.location.href = 'propiedad.html?ref=' + ref;
            }
        });
    });

    // ---- Contact form ----
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const orig = btn.textContent;
            btn.textContent = 'Enviando...';
            btn.disabled = true;
            setTimeout(() => {
                btn.textContent = 'Enviado correctamente';
                btn.style.background = '#2d8a4e';
                btn.style.borderColor = '#2d8a4e';
                setTimeout(() => {
                    btn.textContent = orig;
                    btn.style.background = '';
                    btn.style.borderColor = '';
                    btn.disabled = false;
                    contactForm.reset();
                }, 3000);
            }, 1000);
        });
    }

    // ---- Search form submit ----
    const searchFormEl = document.querySelector('.search-form');
    if (searchFormEl) {
        searchFormEl.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Funcionalidad de busqueda pendiente de conectar con backend.');
        });
    }

    // ---- Inject animation keyframes ----
    const style = document.createElement('style');
    style.textContent = `@keyframes fadeInUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`;
    document.head.appendChild(style);

    // ---- Testimonials Slider ----
    const track = document.getElementById('testimTrack');
    const dotsContainer = document.getElementById('testimDots');
    if (track && dotsContainer) {
        const cards = track.querySelectorAll('.testimonial-card');
        const perView = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
        const totalPages = Math.ceil(cards.length / perView);
        let currentPage = 0;

        // Create dots
        for (let i = 0; i < totalPages; i++) {
            const dot = document.createElement('button');
            dot.className = 'testimonials-dot' + (i === 0 ? ' active' : '');
            dot.addEventListener('click', () => goToPage(i));
            dotsContainer.appendChild(dot);
        }

        function goToPage(page) {
            currentPage = page;
            const cardWidth = cards[0].offsetWidth + 20; // card + gap
            track.style.transform = `translateX(-${currentPage * perView * cardWidth}px)`;
            dotsContainer.querySelectorAll('.testimonials-dot').forEach((d, i) => {
                d.classList.toggle('active', i === currentPage);
            });
        }

        document.getElementById('testimPrev').addEventListener('click', () => {
            goToPage(currentPage > 0 ? currentPage - 1 : totalPages - 1);
        });
        document.getElementById('testimNext').addEventListener('click', () => {
            goToPage(currentPage < totalPages - 1 ? currentPage + 1 : 0);
        });

        // Auto-advance every 5s
        let autoSlide = setInterval(() => {
            goToPage(currentPage < totalPages - 1 ? currentPage + 1 : 0);
        }, 5000);

        // Pause on hover
        track.addEventListener('mouseenter', () => clearInterval(autoSlide));
        track.addEventListener('mouseleave', () => {
            autoSlide = setInterval(() => {
                goToPage(currentPage < totalPages - 1 ? currentPage + 1 : 0);
            }, 5000);
        });
    }

    // ---- Floating Service Nav (Servicios page) ----
    const floatingNav = document.getElementById('svcFloatingNav');
    if (floatingNav) {
        const sections = ['compraventa', 'alquiler', 'gestion', 'hipotecaria', 'legal'];
        const chips = floatingNav.querySelectorAll('.svc-float-chip');
        const heroSection = document.querySelector('.svc-hero');

        // Show/hide based on scroll past hero
        const showNav = () => {
            if (!heroSection) return;
            const heroBottom = heroSection.getBoundingClientRect().bottom;
            if (heroBottom < 0) {
                floatingNav.classList.add('visible');
            } else {
                floatingNav.classList.remove('visible');
            }
        };

        // Highlight active section
        const highlightActive = () => {
            let currentSection = '';
            sections.forEach(id => {
                const el = document.getElementById(id);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= window.innerHeight / 3) {
                        currentSection = id;
                    }
                }
            });
            chips.forEach(chip => {
                chip.classList.toggle('active', chip.dataset.section === currentSection);
            });
        };

        window.addEventListener('scroll', () => {
            showNav();
            highlightActive();
        }, { passive: true });

        // Smooth scroll on click
        chips.forEach(chip => {
            chip.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.getElementById(chip.dataset.section);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }

    // ---- Language Switcher (close on click outside) ----
    document.addEventListener('click', (e) => {
        const switcher = document.getElementById('langSwitcher');
        if (switcher && !switcher.contains(e.target)) {
            switcher.classList.remove('open');
        }
    });

});
