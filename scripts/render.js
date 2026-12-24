/* =========================================================
   RENDER — builds the dynamic sections from PORTFOLIO_DATA
   ========================================================= */
(function () {
    'use strict';

    var data = window.PORTFOLIO_DATA;
    if (!data) return;

    function $(id) { return document.getElementById(id); }
    function list(arr, fn) { return arr.map(fn).join(''); }
    function shortName(company) { return company.split(' — ')[0]; }
    function isExternal(url) { return /^https?:/.test(url); }

    /* ---------- Experience ---------- */
    function questTpl(q, i) {
        var systems = q.systems.length
            ? '<p class="label">SYSTEMS</p><ul class="systems">' +
              list(q.systems, function (s) { return '<li><span class="chk">✔</span> ' + s + '</li>'; }) + '</ul>'
            : '';
        return '' +
            '<article class="quest reveal' + (i ? ' side' : '') + '">' +
                '<div class="quest-head">' +
                    '<span class="quest-badge"><span class="led"></span> ' + q.kind + ' — IN PROGRESS</span>' +
                    '<span class="quest-date">' + q.period + '</span>' +
                '</div>' +
                '<h3>' + q.company + '</h3>' +
                '<p class="quest-sub"><b>' + q.role + '</b></p>' +
                '<p class="quest-desc">' + q.summary + '</p>' +
                '<p class="label">MISSIONS</p>' +
                '<ul class="missions">' + list(q.missions, function (m) { return '<li>' + m + '</li>'; }) + '</ul>' +
                systems +
                '<p class="label">EQUIPPED GEAR</p>' +
                '<ul class="gear">' + list(q.tools, function (t) { return '<li>' + t + '</li>'; }) + '</ul>' +
            '</article>';
    }

    /* ---------- Skills ---------- */
    function usedIn(tool) {
        return data.experience
            .filter(function (q) { return q.tools.indexOf(tool) !== -1; })
            .map(function (q) { return shortName(q.company).toUpperCase(); });
    }

    function skillTpl(item) {
        var name = item[0], abbr = item[1], jobs = usedIn(name);
        var badge = jobs.length
            ? '<p class="item-use">EQUIPPED @ ' + jobs.join(' · ') + '</p>'
            : '<p class="item-use idle">IN INVENTORY</p>';
        return '' +
            '<div class="item' + (jobs.length ? ' equipped' : '') + '">' +
                '<span class="item-ico">' + abbr + '</span>' +
                '<div><h4>' + name + '</h4>' + badge + '</div>' +
            '</div>';
    }

    function groupTpl(g) {
        return '<div class="inv-group reveal"><h3 class="inv-title">' + g.group + '</h3>' +
               '<div class="inv-grid">' + list(g.items, skillTpl) + '</div></div>';
    }

    /* ---------- Projects ---------- */
    function linkTpl(l) {
        var target = isExternal(l[1]) || /\.pdf$/.test(l[1]) || /\.html$/.test(l[1]) ? ' target="_blank" rel="noopener"' : '';
        return '<a class="save-link" href="' + l[1] + '"' + target + '>▶ ' + l[0] + '</a>';
    }

    function projectTpl(p, i) {
        var cats = p.cats.concat(p.legendary ? ['legendary'] : []).join(' ');
        var slot = ('0' + (i + 1)).slice(-2);
        return '' +
            '<article class="save reveal' + (p.legendary ? ' legendary' : '') + '" data-cat="' + cats + '">' +
                '<span class="slot">SLOT ' + slot + '</span>' +
                '<a class="save-img" href="' + p.links[0][1] + '" target="_blank" rel="noopener" tabindex="-1">' +
                    '<img src="' + p.img + '" alt="' + p.title + '" loading="lazy">' +
                '</a>' +
                '<div class="save-body">' +
                    '<span class="rarity">' + (p.legendary ? '★ LEGENDARY' : '◆ RARE') + '</span>' +
                    '<h3>' + p.title + '</h3>' +
                    '<p class="save-desc">' + p.desc + '</p>' +
                    '<p class="tags">' + list(p.tags, function (t) { return '<span>' + t + '</span>'; }) + '</p>' +
                    '<div class="save-links">' + list(p.links, linkTpl) + '</div>' +
                '</div>' +
            '</article>';
    }

    /* ---------- Achievements ---------- */
    function achTpl(a) {
        return '' +
            '<div class="ach reveal' + (a.locked ? ' locked' : '') + '">' +
                '<span class="ach-ico">' + a.icon + '</span>' +
                '<div><h3>' + a.title + '</h3><p>' + a.text + '</p></div>' +
                '<span class="ach-state">' + (a.locked ? 'LOCKED' : 'UNLOCKED') + '</span>' +
            '</div>';
    }

    $('quests').innerHTML = list(data.experience, questTpl);
    $('inventory').innerHTML = list(data.skills, groupTpl);
    $('saves').innerHTML = list(data.projects, projectTpl);
    $('achievements').innerHTML = list(data.achievements, achTpl);
})();
