/* =========================================================
   FX — starfield, 8-bit sound and achievement toasts
   Exposes: window.sfx(name), window.unlock(title, text)
   ========================================================= */
(function () {
    'use strict';

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Starfield ---------- */
    var canvas = document.getElementById('stars');
    var ctx = canvas.getContext('2d');
    var stars = [];

    function resize() {
        canvas.width = innerWidth;
        canvas.height = innerHeight;
        var count = Math.floor(innerWidth * innerHeight / 9000);
        stars = [];
        for (var i = 0; i < count; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                z: Math.random() * 0.8 + 0.2,
                tw: Math.random() * 6.28
            });
        }
    }

    function drawStars(time) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        var scroll = scrollY * 0.15;
        stars.forEach(function (s) {
            var y = (s.y - scroll * s.z) % canvas.height;
            if (y < 0) y += canvas.height;
            var a = 0.35 + Math.sin(time / 600 + s.tw) * 0.3 * s.z;
            ctx.fillStyle = 'rgba(217,228,255,' + a + ')';
            var size = s.z > 0.85 ? 2 : 1;
            ctx.fillRect(s.x | 0, y | 0, size, size);
        });
        if (!reduced) requestAnimationFrame(drawStars);
    }

    addEventListener('resize', resize);
    resize();
    requestAnimationFrame(drawStars);

    /* ---------- Sound (WebAudio square-wave beeps, off by default) ---------- */
    var audio = null;
    var soundOn = false;
    var TONES = {
        move:  [[660, 0.04]],
        select:[[880, 0.06], [1320, 0.08]],
        start: [[523, 0.08], [659, 0.08], [784, 0.12]],
        coin:  [[988, 0.05], [1319, 0.1]],
        power: [[784, 0.06], [988, 0.06], [1319, 0.12]],
        hit:   [[200, 0.12], [140, 0.15]],
        level: [[659, 0.07], [784, 0.07], [1047, 0.14]],
        over:  [[392, 0.15], [330, 0.15], [262, 0.3]],
        unlock:[[784, 0.08], [1047, 0.08], [1568, 0.16]]
    };

    window.sfx = function (name) {
        if (!soundOn || !TONES[name]) return;
        audio = audio || new (window.AudioContext || window.webkitAudioContext)();
        var t = audio.currentTime;
        TONES[name].forEach(function (n) {
            var osc = audio.createOscillator(), gain = audio.createGain();
            osc.type = 'square';
            osc.frequency.value = n[0];
            gain.gain.setValueAtTime(0.05, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + n[1]);
            osc.connect(gain).connect(audio.destination);
            osc.start(t);
            osc.stop(t + n[1]);
            t += n[1] * 0.9;
        });
    };

    var soundBtn = document.getElementById('soundToggle');
    soundBtn.addEventListener('click', function () {
        soundOn = !soundOn;
        soundBtn.textContent = '♪ SOUND: ' + (soundOn ? 'ON' : 'OFF');
        soundBtn.setAttribute('aria-pressed', soundOn);
        window.sfx('select');
    });

    /* ---------- Toasts / achievements ---------- */
    var box = document.getElementById('toasts');
    var unlocked = {};

    window.unlock = function (title, text) {
        if (unlocked[title]) return;
        unlocked[title] = true;
        var el = document.createElement('div');
        el.className = 'toast';
        el.innerHTML = '<span class="t-ico">🏆</span><div><b>ACHIEVEMENT UNLOCKED</b><span></span></div>';
        el.querySelector('span:last-child').textContent = title + ' — ' + text;
        box.appendChild(el);
        window.sfx('unlock');
        setTimeout(function () { el.remove(); }, 3700);
    };
})();
