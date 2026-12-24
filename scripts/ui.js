/* =========================================================
   UI — title screen, navigation, reveal, filters, extras
   ========================================================= */
(function () {
    'use strict';

    var $ = function (s, root) { return (root || document).querySelector(s); };
    var $$ = function (s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); };
    var sfx = function (n) { if (window.sfx) window.sfx(n); };

    /* ---------- Play time clock ---------- */
    var started = Date.now();
    function tick() {
        var s = Math.floor((Date.now() - started) / 1000);
        var txt = Math.floor(s / 3600) + ':' + ('0' + Math.floor(s / 60) % 60).slice(-2) + ':' + ('0' + s % 60).slice(-2);
        $$('[data-playtime]').forEach(function (el) { el.textContent = txt; });
    }
    setInterval(tick, 1000);

    /* ---------- Title screen ---------- */
    var boot = $('#boot');
    var items = $$('#bootMenu button');
    var sel = 0;

    function select(i) {
        sel = (i + items.length) % items.length;
        items.forEach(function (b, j) { b.classList.toggle('sel', j === sel); });
        $('#bootDescTitle').textContent = items[sel].textContent;
        $('#bootDesc').textContent = items[sel].dataset.desc;
    }

    function openBoot() {
        boot.classList.remove('hidden');
        document.body.classList.add('boot-open');
        items[sel].focus();
    }

    function closeBoot(target) {
        boot.classList.add('hidden');
        document.body.classList.remove('boot-open');
        sessionStorage.setItem('bootSeen', '1');
        sfx('start');
        var el = document.getElementById(target);
        if (el) el.scrollIntoView();
    }

    items.forEach(function (b, i) {
        b.addEventListener('mouseenter', function () { if (sel !== i) { select(i); sfx('move'); } });
        b.addEventListener('click', function () { closeBoot(b.dataset.go); });
    });

    document.addEventListener('keydown', function (e) {
        if (boot.classList.contains('hidden')) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); select(sel + 1); items[sel].focus(); sfx('move'); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); select(sel - 1); items[sel].focus(); sfx('move'); }
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); closeBoot(items[sel].dataset.go); }
        else if (e.key === 'Escape') { closeBoot(); }
    });

    select(0);
    // Skip the title screen if already seen this session or opened via a deep link (#section)
    if (sessionStorage.getItem('bootSeen') || location.hash) {
        boot.style.transition = 'none';
        boot.classList.add('hidden');
        requestAnimationFrame(function () { boot.style.transition = ''; });
    }
    else { document.body.classList.add('boot-open'); }

    $('#openBoot').addEventListener('click', function () { closeMenu(); openBoot(); });

    /* ---------- Mobile menu ---------- */
    var sidebar = $('#sidebar'), menuBtn = $('#menuBtn');
    function closeMenu() { sidebar.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
    menuBtn.addEventListener('click', function () {
        var open = sidebar.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open);
    });
    $$('.side-nav a').forEach(function (a) { a.addEventListener('click', closeMenu); });

    /* ---------- Active section + exploration ---------- */
    var links = $$('.side-nav a');
    var sections = links.map(function (a) { return document.getElementById(a.dataset.sec); });
    var visited = {};

    var navObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var id = entry.target.id;
            links.forEach(function (a) { a.classList.toggle('active', a.dataset.sec === id); });
            if (visited[id]) return;
            visited[id] = true;
            var link = $('.side-nav a[data-sec="' + id + '"]');
            link.classList.add('visited');
            var count = Object.keys(visited).length;
            $('#explored').textContent = Math.round(count / sections.length * 100) + '%';
            if (count === sections.length && window.unlock) window.unlock('Cartographer', 'explored the whole map');
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { navObserver.observe(s); });

    /* ---------- Reveal on scroll ---------- */
    var revealObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) { entry.target.classList.add('in'); obs.unobserve(entry.target); }
        });
    }, { threshold: 0.12 });
    $$('.reveal').forEach(function (el) { revealObserver.observe(el); });

    /* ---------- Project filters ---------- */
    $$('.filter').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var f = btn.dataset.filter;
            $$('.filter').forEach(function (b) { b.classList.toggle('active', b === btn); });
            $$('.save').forEach(function (card) {
                var show = f === 'all' || card.dataset.cat.split(' ').indexOf(f) !== -1;
                card.classList.toggle('hide', !show);
            });
            sfx('select');
        });
    });

    /* ---------- Hero typewriter ---------- */
    var typed = $('#typed'), phrase = "Hello, I'm", n = 0;
    (function type() {
        typed.textContent = phrase.slice(0, ++n);
        if (n < phrase.length) setTimeout(type, 90);
    })();

    /* ---------- Konami code ---------- */
    var code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    var pos = 0;
    document.addEventListener('keydown', function (e) {
        pos = e.key === code[pos] ? pos + 1 : (e.key === code[0] ? 1 : 0);
        if (pos === code.length) {
            pos = 0;
            document.body.classList.toggle('cheat');
            if (window.unlock) window.unlock('Old School', 'konami code activated');
        }
    });

    $('#year').textContent = new Date().getFullYear();
})();
