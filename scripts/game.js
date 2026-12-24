/* =========================================================
   DEPLOY DASH — a tiny arcade game for the hero cabinet.
   Collect commits (+10) and features (+50), dodge bugs.
   ========================================================= */
(function () {
    'use strict';

    var canvas = document.getElementById('game');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var W = canvas.width, H = canvas.height;
    var GROUND = H - 16;
    var FONT = '8px "Press Start 2P", monospace';

    // ---------- Pixel sprites ----------
    var PAL = {
        '#': '#d9e4ff', 'c': '#7ef9ff', 'p': '#ff5fd2', 'y': '#ffd84d',
        'g': '#6bff8f', 'r': '#ff4d6d', 'o': '#ff9a3d', 'w': '#ffffff', 'd': '#3a2a8c'
    };
    var SPR = {
        ship: [
            '.......cc.......',
            '......cccc......',
            '......cwwc......',
            '.....pcwwcp.....',
            '....#########...',
            '...###########..',
            '..####.##.####..',
            '.###p..##..p###.',
            '##.....oo.....##',
            '.......yy.......'
        ],
        bug: [
            '..r...r..',
            '...r.r...',
            '..rrrrr..',
            '.rrwrwrr.',
            'rrrrrrrrr',
            'r.rrrrr.r',
            'r.r...r.r',
            '...r.r...'
        ],
        commit: [
            '..gggg..',
            '.gg..gg.',
            'gg....gg',
            'g..gg..g',
            'g..gg..g',
            'gg....gg',
            '.gg..gg.',
            '..gggg..'
        ],
        star: [
            '....y....',
            '....y....',
            '...yyy...',
            'yyyywyyyy',
            '.yyywyyy.',
            '..yyyyy..',
            '..yy.yy..',
            '.yy...yy.',
            '.y.....y.'
        ],
        heart: [
            '.rr.rr.',
            'rrrrrrr',
            'rrrrrrr',
            '.rrrrr.',
            '..rrr..',
            '...r...'
        ]
    };

    function draw(name, x, y, s) {
        var rows = SPR[name]; s = s || 1;
        for (var j = 0; j < rows.length; j++) {
            for (var i = 0; i < rows[j].length; i++) {
                var ch = rows[j][i];
                if (ch === '.') continue;
                ctx.fillStyle = PAL[ch];
                ctx.fillRect(Math.round(x + i * s), Math.round(y + j * s), s, s);
            }
        }
    }
    function sprW(n, s) { return SPR[n][0].length * (s || 1); }
    function sprH(n, s) { return SPR[n].length * (s || 1); }

    // ---------- State ----------
    var state = 'title';
    var focused = false;
    var input = { left: false, right: false };
    var player, items, particles, popups, stars, score, lives, level, spawnT, shake, inv, t;
    var hi = +(localStorage.getItem('deployDashHi') || 0);
    var newHi = false;
    var reported100 = false;

    stars = [];
    for (var k = 0; k < 50; k++) {
        stars.push({ x: Math.random() * W, y: Math.random() * H, v: 6 + Math.random() * 30, c: Math.random() < .2 ? '#a66bff' : '#ffffff' });
    }

    function reset() {
        player = { x: W / 2 - 8, y: GROUND - 12, w: 16, h: 10, v: 130 };
        items = []; particles = []; popups = [];
        score = 0; lives = 3; level = 1; spawnT = 0.4; shake = 0; inv = 0; newHi = false;
    }
    reset();
    t = 0;

    function sfx(n) { if (window.sfx) window.sfx(n); }

    function start() {
        reset();
        state = 'play';
        sfx('start');
    }

    function gameOver() {
        state = 'over';
        if (score > hi) { hi = score; newHi = true; localStorage.setItem('deployDashHi', hi); }
        sfx('over');
    }

    function spawn() {
        var r = Math.random();
        var type = r < 0.47 ? 'bug' : r < 0.9 ? 'commit' : 'star';
        var w = sprW(type);
        items.push({
            type: type,
            x: 6 + Math.random() * (W - 12 - w),
            y: 18,
            w: w, h: sprH(type),
            vy: 38 + Math.random() * 30 + level * 9,
            wob: Math.random() * 6.28
        });
    }

    function burst(x, y, color, n) {
        for (var i = 0; i < n; i++) {
            var a = Math.random() * 6.28, sp = 20 + Math.random() * 70;
            particles.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: .5 + Math.random() * .4, c: color });
        }
    }

    function hit(a, b) {
        return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    }

    // ---------- Update ----------
    function update(dt) {
        t += dt;
        stars.forEach(function (s) {
            s.y += s.v * dt * (state === 'play' ? 1 + level * .15 : 1);
            if (s.y > H) { s.y = 0; s.x = Math.random() * W; }
        });

        particles = particles.filter(function (p) {
            p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 120 * dt; p.life -= dt; return p.life > 0;
        });
        popups = popups.filter(function (p) { p.y -= 20 * dt; p.life -= dt; return p.life > 0; });
        if (shake > 0) shake -= dt;

        if (state !== 'play') return;

        var dir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
        player.x = Math.max(2, Math.min(W - player.w - 2, player.x + dir * player.v * dt));
        if (inv > 0) inv -= dt;

        spawnT -= dt;
        if (spawnT <= 0) {
            spawn();
            spawnT = Math.max(0.28, 0.95 - level * 0.08) * (0.6 + Math.random() * 0.6);
        }

        var hb = { x: player.x + 2, y: player.y + 2, w: player.w - 4, h: player.h - 2 };
        items = items.filter(function (it) {
            it.y += it.vy * dt;
            it.wob += dt * 4;
            if (hit(hb, it)) {
                var cx = it.x + it.w / 2, cy = it.y + it.h / 2;
                if (it.type === 'bug') {
                    if (inv <= 0) {
                        lives--; inv = 1.2; shake = .35;
                        burst(cx, cy, '#ff4d6d', 18);
                        popups.push({ x: cx, y: cy, txt: 'BUG!', c: '#ff4d6d', life: .8 });
                        sfx('hit');
                        if (lives <= 0) gameOver();
                    }
                } else {
                    var pts = it.type === 'star' ? 50 : 10;
                    score += pts;
                    burst(cx, cy, it.type === 'star' ? '#ffd84d' : '#6bff8f', it.type === 'star' ? 16 : 8);
                    popups.push({ x: cx, y: cy, txt: '+' + pts, c: it.type === 'star' ? '#ffd84d' : '#6bff8f', life: .7 });
                    sfx(it.type === 'star' ? 'power' : 'coin');
                    var nl = 1 + Math.floor(score / 150);
                    if (nl > level) { level = nl; popups.push({ x: W / 2, y: H / 2, txt: 'LEVEL ' + level, c: '#7ef9ff', life: 1.2 }); sfx('level'); }
                    if (!reported100 && score >= 100 && window.unlock) { reported100 = true; window.unlock('Arcade Rookie', 'Scored 100+ in Deploy Dash'); }
                }
                return false;
            }
            if (it.y > GROUND) {
                if (it.type === 'bug') burst(it.x + it.w / 2, GROUND, '#a66bff', 4);
                return false;
            }
            return true;
        });
    }

    // ---------- Render ----------
    function pad(n) { return ('00000' + n).slice(-5); }

    function text(str, x, y, color, align) {
        ctx.font = FONT; ctx.textBaseline = 'top'; ctx.textAlign = align || 'left';
        ctx.fillStyle = '#000'; ctx.fillText(str, x + 1, y + 1);
        ctx.fillStyle = color; ctx.fillText(str, x, y);
    }

    function render() {
        ctx.save();
        if (shake > 0) ctx.translate((Math.random() - .5) * 6, (Math.random() - .5) * 6);

        // bg
        var g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, '#05041a'); g.addColorStop(1, '#170d3d');
        ctx.fillStyle = g; ctx.fillRect(-4, -4, W + 8, H + 8);
        stars.forEach(function (s) { ctx.fillStyle = s.c; ctx.globalAlpha = s.v / 40; ctx.fillRect(s.x | 0, s.y | 0, 1, s.v > 26 ? 2 : 1); });
        ctx.globalAlpha = 1;

        // ground
        ctx.fillStyle = '#a66bff'; ctx.fillRect(0, GROUND + 2, W, 1);
        ctx.fillStyle = 'rgba(166,107,255,.25)'; ctx.fillRect(0, GROUND + 3, W, H - GROUND);
        ctx.font = '6px "Press Start 2P", monospace';
        ctx.fillStyle = '#6a5aa8'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillText('MAIN BRANCH', 4, GROUND + 6);

        if (state === 'title') renderTitle();
        else {
            items.forEach(function (it) { draw(it.type, it.x + Math.sin(it.wob) * (it.type === 'bug' ? 1.5 : 0), it.y); });
            if (state === 'play' && !(inv > 0 && Math.floor(t * 12) % 2)) draw('ship', player.x, player.y);
            particles.forEach(function (p) { ctx.fillStyle = p.c; ctx.globalAlpha = Math.min(1, p.life * 2); ctx.fillRect(p.x | 0, p.y | 0, 2, 2); });
            ctx.globalAlpha = 1;
            popups.forEach(function (p) { ctx.globalAlpha = Math.min(1, p.life * 2); text(p.txt, p.x, p.y, p.c, 'center'); });
            ctx.globalAlpha = 1;

            // HUD
            text('SCORE ' + pad(score), 6, 6, '#d9e4ff');
            text('HI ' + pad(Math.max(hi, score)), W - 6, 6, '#7ef9ff', 'right');
            for (var i = 0; i < 3; i++) {
                ctx.globalAlpha = i < lives ? 1 : .2;
                draw('heart', W - 30 + i * 9, GROUND + 6);
            }
            ctx.globalAlpha = 1;

            if (state === 'over') renderOver();
        }

        if (!focused && state !== 'title') {
            ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(0, H / 2 - 14, W, 28);
            text('PAUSED - CLICK TO PLAY', W / 2, H / 2 - 4, '#ffd84d', 'center');
        }
        ctx.restore();
    }

    function renderTitle() {
        var bob = Math.sin(t * 3) * 2;
        ctx.font = '16px "Press Start 2P", monospace';
        ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        ctx.fillStyle = '#4a0a40'; ctx.fillText('DEPLOY', W / 2 + 2, 30 + 2); ctx.fillText('DASH', W / 2 + 2, 52 + 2);
        ctx.fillStyle = '#ff5fd2'; ctx.fillText('DEPLOY', W / 2, 30);
        ctx.fillStyle = '#7ef9ff'; ctx.fillText('DASH', W / 2, 52);

        draw('commit', 58, 92); text('COMMIT  +10', 74, 92, '#6bff8f');
        draw('star', 57, 110); text('FEATURE +50', 74, 111, '#ffd84d');
        draw('bug', 57, 129); text('BUG = -1 HP', 74, 129, '#ff4d6d');

        if (Math.floor(t * 2) % 2 === 0) text(focused ? 'PRESS ENTER' : 'CLICK TO PLAY', W / 2, 158, '#ffffff', 'center');
        text('HI ' + pad(hi), W / 2, 176, '#7ef9ff', 'center');
        draw('ship', W / 2 - 8 + Math.sin(t * 1.3) * 60, GROUND - 12 + bob);
    }

    function renderOver() {
        ctx.fillStyle = 'rgba(5,4,26,.78)'; ctx.fillRect(20, 54, W - 40, 104);
        ctx.strokeStyle = '#ff4d6d'; ctx.strokeRect(20.5, 54.5, W - 41, 103);
        text('BUILD FAILED', W / 2, 68, '#ff4d6d', 'center');
        text('SCORE ' + pad(score), W / 2, 92, '#d9e4ff', 'center');
        if (newHi) text('NEW HIGH SCORE!', W / 2, 110, '#ffd84d', 'center');
        if (Math.floor(t * 2) % 2 === 0) text('ENTER TO RETRY', W / 2, 136, '#7ef9ff', 'center');
    }

    // ---------- Loop ----------
    var last = performance.now();
    function loop(now) {
        var dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (focused || state === 'title') update(dt);
        else t += dt;
        render();
        requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    // ---------- Input ----------
    function setFocus(on) {
        focused = on;
        canvas.classList.toggle('focused', on);
        if (!on) { input.left = input.right = false; }
    }

    function primary() {
        if (!focused) setFocus(true);
        if (state !== 'play') start();
    }

    canvas.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse') return; // touch is handled by touchstart below
        e.preventDefault(); canvas.focus(); primary();
    });

    document.addEventListener('pointerdown', function (e) {
        if (!focused) return;
        if (!e.target.closest('.cabinet')) setFocus(false);
    });

    document.addEventListener('keydown', function (e) {
        if (!focused) return;
        var k = e.key;
        if (k === 'ArrowLeft' || k === 'a' || k === 'A') { input.left = true; e.preventDefault(); }
        else if (k === 'ArrowRight' || k === 'd' || k === 'D') { input.right = true; e.preventDefault(); }
        else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (state !== 'play') start(); }
        else if (k === 'Escape') { e.preventDefault(); state = 'title'; setFocus(false); canvas.blur(); }
        else if (k === 'ArrowUp' || k === 'ArrowDown') { e.preventDefault(); }
    });
    document.addEventListener('keyup', function (e) {
        var k = e.key;
        if (k === 'ArrowLeft' || k === 'a' || k === 'A') input.left = false;
        if (k === 'ArrowRight' || k === 'd' || k === 'D') input.right = false;
    });

    // On-screen buttons
    // Mouse uses pointer events. Touch uses touchstart/touchend with preventDefault:
    // that is what stops the phone from selecting text, opening the copy menu
    // and waiting to see if it is a double-tap zoom (the "delay").
    var NO_SCROLL = { passive: false };

    document.querySelectorAll('.cabinet .key').forEach(function (btn) {
        var key = btn.dataset.key;
        var fingers = 0;

        function press() {
            btn.classList.add('pressed');
            if (key === 'left' || key === 'right') { if (!focused) setFocus(true); if (state !== 'play') start(); input[key] = true; }
            else if (key === 'start') primary();
            else if (key === 'esc') { state = 'title'; setFocus(false); }
        }
        function release() {
            btn.classList.remove('pressed');
            if (key === 'left' || key === 'right') input[key] = false;
        }

        // Touch (phones)
        btn.addEventListener('touchstart', function (e) {
            e.preventDefault();
            fingers += e.changedTouches.length;
            press();
        }, NO_SCROLL);
        function touchEnd(e) {
            e.preventDefault();
            fingers = Math.max(0, fingers - e.changedTouches.length);
            if (!fingers) release();
        }
        btn.addEventListener('touchend', touchEnd, NO_SCROLL);
        btn.addEventListener('touchcancel', touchEnd, NO_SCROLL);

        // Mouse (desktop)
        btn.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') { e.preventDefault(); press(); } });
        btn.addEventListener('pointerup', function (e) { if (e.pointerType === 'mouse') release(); });
        btn.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') release(); });
    });

    // Tapping the game screen on a phone: same idea, no selection or zoom delay
    canvas.addEventListener('touchstart', function (e) { e.preventDefault(); canvas.focus(); primary(); }, NO_SCROLL);

    // Long-press on mobile opens the context/copy menu: block it inside the cabinet
    var cabinet = canvas.closest('.cabinet');
    cabinet.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    cabinet.addEventListener('selectstart', function (e) { e.preventDefault(); });

    window.addEventListener('blur', function () { setFocus(false); });

    window.DeployDash = { isFocused: function () { return focused; } };
})();
