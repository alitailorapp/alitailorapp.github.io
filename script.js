/* ============================================================
   Ali Tailor — Coverflow review slider
   Real Google Play Store reviews, exact text and English names.
   ============================================================ */
(function () {
    'use strict';

    var reviews = [
        {
            name: "Yasir Amin",
            rating: 5,
            date: "20 Sep 2026",
            text: "Hello developer, I used your app and I liked it very much. It looks very simple and is very easy to use. I had tested many apps before this one. But the quality that I needed is all there in this app and I am quite satisfied using this app.And I will tell others to try this app once. I hope everyone likes it and thank you very much, developer. You did a great job."
        },
        {
            name: "Kharam Khan",
            rating: 5,
            date: "27 Sep 2026",
            text: "The developer has made a very nice app, I like it very much. I was looking for an app that was easy to understand and suited my needs.Thank you very much for bringing us such a good thing.I would recommend everyone to give this app a try and I hope everyone will like it. Many thanks to the developer."
        },
        {
            name: "Ali'sME",
            rating: 5,
            date: "20 Oct 2026",
            text: "Hi, my perspective has changed after using this app.I like this app very much. I will recommend others to try this app. I hope everyone will like it. Thanks to the creator of this app."
        },
        {
            name: "Malik SUB",
            rating: 5,
            date: "26 Sep 2026",
            text: "⭐⭐⭐⭐⭐ Ali Tailor is an excellent tailoring service. The app is easy to use, fast, and works smoothly. The service is professional, and the quality of work is very good. Highly recommended for anyone looking for reliable tailoring services!"
        },
        {
            name: "Mian Waris",
            rating: 5,
            date: "26 Sep 2026",
            text: "Very good👍 Boat is a good app and is also easy 5 stars"
        },
        {
            name: "Fazal Hussain",
            rating: 4,
            date: "20 Sep 2026",
            text: "Good working. so easy ."
        },
        {
            name: "M Ahsan Ayaz",
            rating: 5,
            date: "05 Dec 2026",
            text: "so easy . good app 👍👍👍"
        },
        {
            name: "Imran Khan",
            rating: 5,
            date: "21 Sep 2026",
            text: "good 👍"
        }
    ];

    var stage = document.getElementById('reviewStage');
    var track = document.getElementById('reviewTrack');
    var dotsBox = document.getElementById('reviewDots');
    if (!stage || !track || !dotsBox) return;

    var prevBtn = document.getElementById('reviewPrev');
    var nextBtn = document.getElementById('reviewNext');
    var colors = ['var(--orange)', 'var(--green)', 'var(--blue)', 'var(--purple)',
                  'var(--coral)', 'var(--yellow)', 'var(--mint)', 'var(--pink)'];
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var current = 0;
    var timer = null;
    var sliderVisible = true;

    /* build cards and dots from the review data */
    reviews.forEach(function (review, index) {
        var card = document.createElement('article');
        card.className = 'review-card';
        card.style.setProperty('--card-color', colors[index % colors.length]);

        var stars = document.createElement('div');
        stars.className = 'review-stars';
        stars.setAttribute('aria-label', review.rating + ' out of 5 stars');
        stars.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);

        var quote = document.createElement('p');
        quote.className = 'review-text';
        quote.textContent = review.text;

        var meta = document.createElement('div');
        meta.className = 'review-meta';
        var name = document.createElement('strong');
        name.textContent = review.name;
        var date = document.createElement('span');
        date.textContent = review.date;
        meta.appendChild(name);
        meta.appendChild(date);

        card.appendChild(stars);
        card.appendChild(quote);
        card.appendChild(meta);

        /* click a side card to bring it to the centre */
        card.addEventListener('click', function () {
            if (index !== current) {
                current = index;
                render();
                restart();
            }
        });

        track.appendChild(card);

        var dot = document.createElement('button');
        dot.className = 'review-dot';
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Show review ' + (index + 1) + ': ' + review.name);
        dot.addEventListener('click', function () {
            current = index;
            render();
            restart();
        });
        dotsBox.appendChild(dot);
    });

    var cards = Array.prototype.slice.call(track.children);
    var dots = Array.prototype.slice.call(dotsBox.children);

    function render() {
        var half = reviews.length / 2;
        cards.forEach(function (card, index) {
            var diff = index - current;
            if (diff > half) diff -= reviews.length;
            if (diff < -half) diff += reviews.length;

            var state;
            if (diff === 0) state = 'is-center';
            else if (diff === 1) state = 'is-right';
            else if (diff === -1) state = 'is-left';
            else if (diff === 2) state = 'is-far-right';
            else if (diff === -2) state = 'is-far-left';
            else state = 'is-bg';

            card.className = 'review-card ' + state;
            card.setAttribute('aria-hidden', state === 'is-center' ? 'false' : 'true');
        });

        dots.forEach(function (dot, index) {
            var active = index === current;
            dot.classList.toggle('is-active', active);
            dot.setAttribute('aria-current', active ? 'true' : 'false');
        });
    }

    function next() {
        current = (current + 1) % reviews.length;
        render();
    }

    function prev() {
        current = (current - 1 + reviews.length) % reviews.length;
        render();
    }

    function restart() {
        if (timer) clearInterval(timer);
        if (!reduceMotion && sliderVisible) timer = setInterval(next, 5000);
    }

    if (nextBtn) nextBtn.addEventListener('click', function () { next(); restart(); });
    if (prevBtn) prevBtn.addEventListener('click', function () { prev(); restart(); });

    /* pause on hover or keyboard focus */
    stage.addEventListener('mouseenter', function () { if (timer) clearInterval(timer); });
    stage.addEventListener('mouseleave', restart);
    stage.addEventListener('focusin', function () { if (timer) clearInterval(timer); });
    stage.addEventListener('focusout', restart);

    /* don't animate off-screen — a common cause of stutter on mobile */
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
            sliderVisible = entries[0].isIntersecting;
            restart();
        }, { threshold: 0.2 }).observe(stage);
    }

    stage.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowRight') { event.preventDefault(); next(); restart(); }
        if (event.key === 'ArrowLeft') { event.preventDefault(); prev(); restart(); }
    });

    /* touch swipe */
    var startX = null;
    stage.addEventListener('touchstart', function (event) {
        startX = event.touches[0].clientX;
    }, { passive: true });
    stage.addEventListener('touchend', function (event) {
        if (startX === null) return;
        var delta = event.changedTouches[0].clientX - startX;
        if (Math.abs(delta) > 45) {
            if (delta < 0) next(); else prev();
            restart();
        }
        startX = null;
    }, { passive: true });

    render();
    restart();
})();

/* ============================================================
   Site-wide: year, hamburger navigation, active page, back-to-top
   ============================================================ */
(function () {
    'use strict';

    /* footer year on every page */
    Array.prototype.forEach.call(document.querySelectorAll('.year'), function (el) {
        el.textContent = new Date().getFullYear();
    });

    var toggle = document.getElementById('navToggle');
    var nav = document.getElementById('siteNav');

    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            var open = nav.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        });

        nav.addEventListener('click', function (event) {
            if (event.target.tagName === 'A') {
                nav.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });

        document.addEventListener('click', function (event) {
            if (!event.target.closest('.nav-wrap')) {
                nav.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') {
                nav.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });

        /* highlight the page the visitor is on */
        var currentFile = decodeURIComponent(window.location.pathname.split('/').pop()) || 'index.html';
        Array.prototype.forEach.call(nav.querySelectorAll('a'), function (link) {
            var href = decodeURIComponent(link.getAttribute('href') || '');
            var target = href.replace(/^https?:\/\/[^/]+\//, '').split('#')[0] || 'index.html';
            if (target === currentFile) link.classList.add('is-active');
        });
    }

    var backToTop = document.getElementById('backToTop');
    if (backToTop) {
        function onScroll() {
            if (window.scrollY > 320) backToTop.classList.add('is-visible');
            else backToTop.classList.remove('is-visible');
        }
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
})();

/* ============================================================
   Scroll Reveal — repeat: show while in view, hide when it leaves
   ============================================================ */
(function () {
    'use strict';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var selector = [
        '.hero h1', '.hero p', '.hero-points', '.play-badge',
        '.features h2', '.cards > .card',
        '.header-banner', '.page-wrap > .card', '.section',
        '.note-box', '.contact-box', '.info-row', '.faq-item',
        '.button-group', '.contact-card',
        '.testimonials h2', '.section-sub', '.review-stage', '.review-dots',
        '.site-footer'
    ].join(',');

    var els = Array.prototype.slice.call(document.querySelectorAll(selector));
    if (!els.length) return;

    document.documentElement.classList.add('has-reveal');
    els.forEach(function (el, i) {
        el.classList.add('reveal');
        el.style.transitionDelay = (Math.min(i % 5, 4) * 60) + 'ms';
    });

    if (!('IntersectionObserver' in window)) {
        els.forEach(function (el) { el.classList.add('is-visible'); });
        return;
    }

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    els.forEach(function (el) { observer.observe(el); });
})();

/* ============================================================
   Hero slider — one screenshot at a time, auto-rotate, pauses off-screen
   ============================================================ */
(function () {
    'use strict';
    var box = document.getElementById('heroCarousel');
    if (!box) return;
    var shots = Array.prototype.slice.call(box.querySelectorAll('.hero-shot'));
    var cap = document.getElementById('heroShotCaption');
    var labels = ['Home / Welcome', 'Order Management', 'Measurement Registration',
                  'Customer Details', 'Credit / Add Credit', 'Dashboard Summary', 'Settings'];
    var i = 0, timer = null, visible = true;

    function show(n) {
        i = (n + shots.length) % shots.length;
        shots.forEach(function (el, k) { el.classList.toggle('is-on', k === i); });
        if (cap && labels[i]) cap.textContent = labels[i];
    }
    function play() {
        if (timer) clearInterval(timer);
        if (visible && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            timer = setInterval(function () { show(i + 1); }, 4500);
        }
    }
    var prev = document.getElementById('heroShotPrev');
    var next = document.getElementById('heroShotNext');
    if (prev) prev.addEventListener('click', function () { show(i - 1); play(); });
    if (next) next.addEventListener('click', function () { show(i + 1); play(); });
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
            visible = entries[0].isIntersecting;
            play();
        }, { threshold: 0.2 }).observe(box);
    }
    show(0);
    play();
})();

/* ── Feature cards: inline accordion on mobile, popup on desktop ───── */
(function () {
    var toggles = document.querySelectorAll('.feature-card .card-toggle');
    if (!toggles.length) return;

    var dialog = document.getElementById('featureDialog');
    var dlgBody = document.getElementById('featureDialogBody');
    var dlgTitle = document.getElementById('featureDialogTitle');
    var dlgSub = document.getElementById('featureDialogSub');
    var dlgIcon = document.getElementById('featureDialogIcon');
    var closeBtn = document.getElementById('featureDialogClose');
    var smallScreen = window.matchMedia('(max-width: 900px)');
    var activeToggle = null;
    var hasDialog = dialog && dlgBody && typeof dialog.showModal === 'function';

    function panelOf(btn) { return document.getElementById(btn.getAttribute('aria-controls')); }
    function cardOf(btn) { return btn.closest ? btn.closest('.feature-card') : btn.parentNode; }

    function collapseAll(except) {
        Array.prototype.forEach.call(toggles, function (other) {
            if (other === except) return;
            other.setAttribute('aria-expanded', 'false');
            other.removeAttribute('aria-haspopup');
            var p = panelOf(other);
            if (p) {
                p.hidden = true;
                if (p.parentNode !== cardOf(other)) cardOf(other).appendChild(p);
            }
        });
    }

    function closeInline(btn) {
        btn.setAttribute('aria-expanded', 'false');
        var p = panelOf(btn);
        if (p) p.hidden = true;
    }

    function openInline(btn) {
        var p = panelOf(btn);
        if (!p) return;
        if (p.parentNode !== cardOf(btn)) cardOf(btn).appendChild(p);
        btn.setAttribute('aria-expanded', 'true');
        p.hidden = false;
    }

    function openModal(btn) {
        var p = panelOf(btn);
        if (!p) return;
        var card = cardOf(btn);
        activeToggle = btn;
        var title = card.querySelector('.card-title');
        var summary = card.querySelector('.card-summary');
        var icon = card.querySelector('.icon');
        if (dlgTitle && title) dlgTitle.textContent = title.textContent.trim();
        if (dlgSub && summary) dlgSub.textContent = summary.textContent.trim();
        if (dlgIcon && icon) dlgIcon.textContent = icon.textContent.trim();
        dlgBody.appendChild(p);
        p.hidden = false;
        btn.setAttribute('aria-expanded', 'true');
        btn.setAttribute('aria-haspopup', 'dialog');
        document.body.classList.add('dialog-open');
        dialog.showModal();
        if (closeBtn) closeBtn.focus();
    }

    Array.prototype.forEach.call(toggles, function (btn) {
        btn.addEventListener('click', function () {
            var isOpen = btn.getAttribute('aria-expanded') === 'true';
            collapseAll(btn);
            if (isOpen) {
                if (dialog && dialog.open) dialog.close();
                else closeInline(btn);
                return;
            }
            if (hasDialog && !smallScreen.matches) openModal(btn);
            else openInline(btn);
        });
    });

    if (!hasDialog) return;

    if (closeBtn) closeBtn.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) {
        if (e.target === dialog) dialog.close();
    });

    dialog.addEventListener('close', function () {
        document.body.classList.remove('dialog-open');
        Array.prototype.forEach.call(toggles, function (btn) {
            btn.setAttribute('aria-expanded', 'false');
            btn.removeAttribute('aria-haspopup');
            var p = panelOf(btn);
            if (p) {
                p.hidden = true;
                if (p.parentNode === dlgBody) cardOf(btn).appendChild(p);
            }
        });
        if (activeToggle) {
            if (activeToggle.focus) activeToggle.focus({ preventScroll: true });
            activeToggle = null;
        }
    });

    function onViewportChange(e) {
        if (e.matches && dialog.open) dialog.close();
    }
    if (smallScreen.addEventListener) smallScreen.addEventListener('change', onViewportChange);
    else if (smallScreen.addListener) smallScreen.addListener(onViewportChange);
})();

/* ── Lightweight app preview (Demo.html) ──────────────────────────── */
(function () {
    var tabsBox = document.getElementById('demoTabs');
    var img = document.getElementById('demoImg');
    var caption = document.getElementById('demoCaption');
    if (!tabsBox || !img || !caption) return;

    var screens = [
        {
            label: 'Home',
            src: 'main-features/main-screen-compact.webp', w: 540, h: 820,
            alt: 'Ali Tailor home screen',
            text: 'The home screen: register a customer, start a new order, manage orders, or tap Credit, Dashboard and Settings at the bottom.'
        },
        {
            label: 'Measurements',
            src: 'main-features/customer-registration.webp', w: 540, h: 2686,
            alt: 'Customer registration form with Gents, Ladies and Pant Coat tabs',
            text: 'Gents, Ladies and Pant Coat tabs, measurements, extra stitching options and notes. Customer names and phone numbers are blurred in this preview.'
        },
        {
            label: 'New Order',
            src: 'main-features/new-order.webp', w: 540, h: 1978,
            alt: 'New order form with customer, dates, amounts and photos',
            text: 'Pick a customer, set order and delivery dates, enter amounts and quantity (Total is calculated automatically), add cloth and design photos, then Save Order.'
        },
        {
            label: 'Credit',
            src: 'main-features/credit-list.webp', w: 540, h: 2810,
            alt: 'Credit List with saved credit records and Collect actions',
            text: 'Saved credit entries with Call, WhatsApp, PDF and Collect actions. Tap Collect to move a credit to Collection List. Names and phone numbers are blurred.'
        },
        {
            label: 'Order Tracking',
            src: 'main-features/order-management.webp', w: 540, h: 576,
            alt: 'Order Management with normal, yellow and red delivery alerts',
            text: 'Pending, Working, Complete and Delivered tabs. Normal rows are on schedule, yellow marks a delivery about 2 days away and red marks an overdue order.'
        },
        {
            label: 'Dashboard',
            src: 'main-features/dashboard-summary.webp', w: 540, h: 1230,
            alt: 'Dashboard summary with orders, customers, credit and collections',
            text: 'Daily, Weekly, Monthly and Yearly summary of orders, new customers, credit and collections.'
        }
    ];
    var current = 0;
    var buttons = [];

    screens.forEach(function (s, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'demo-tab';
        b.textContent = s.label;
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
        b.addEventListener('click', function () { show(i); });
        tabsBox.appendChild(b);
        buttons.push(b);
    });

    function show(i) {
        current = (i + screens.length) % screens.length;
        var s = screens[current];
        img.src = s.src;
        img.alt = s.alt;
        img.width = s.w;
        img.height = s.h;
        caption.textContent = s.text;
        buttons.forEach(function (b, k) {
            b.setAttribute('aria-selected', k === current ? 'true' : 'false');
        });
    }

    var prev = document.getElementById('demoPrev');
    var next = document.getElementById('demoNext');
    var stage = document.getElementById('demoStage');
    if (prev) prev.addEventListener('click', function () { show(current - 1); });
    if (next) next.addEventListener('click', function () { show(current + 1); });
    if (stage) stage.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
    });
    show(0);
})();
