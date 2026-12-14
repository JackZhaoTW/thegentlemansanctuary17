/* The Gentleman's Sanctuary｜紳室 — 網站互動 */
(function () {
    'use strict';

    var AGE_KEY = 'ageVerifiedAt';

    var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

    // 讓 Tab 鍵停留在對話框內
    function trapFocus(container, e) {
        if (e.key !== 'Tab') return;
        var items = Array.prototype.filter.call(container.querySelectorAll(FOCUSABLE), function (el) {
            return el.offsetParent !== null;
        });
        if (!items.length) return;
        var first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    /* ---------- 年齡驗證 ---------- */
    function initAgeGate() {
        var modal = document.getElementById('age-modal');
        if (!modal) return;
        var html = document.documentElement;
        // 視窗開著時，頁面其他部分不能被點到或用 Tab 走到
        var others = Array.prototype.filter.call(document.body.children, function (el) {
            return el !== modal && el.tagName !== 'SCRIPT';
        });
        function setInert(on) {
            others.forEach(function (el) {
                if (on) { el.setAttribute('inert', ''); el.setAttribute('aria-hidden', 'true'); }
                else { el.removeAttribute('inert'); el.removeAttribute('aria-hidden'); }
            });
        }

        if (html.classList.contains('age-ok')) {
            modal.setAttribute('hidden', '');
            return;
        }

        var accept = document.getElementById('btn-accept');
        var decline = document.getElementById('btn-decline');
        var msg = document.getElementById('age-decline-msg');
        document.body.classList.add('no-scroll');
        setInert(true);
        if (accept) accept.focus();

        modal.addEventListener('keydown', function (e) { trapFocus(modal, e); });

        if (accept) accept.addEventListener('click', function () {
            try { localStorage.setItem(AGE_KEY, String(Date.now())); } catch (e) { /* 略過 */ }
            modal.style.opacity = '0';
            document.body.classList.remove('no-scroll');
            setInert(false);
            setTimeout(function () {
                html.classList.add('age-ok');
                modal.setAttribute('hidden', '');
                modal.style.opacity = '';
                // 焦點移到頁面主標題，鍵盤使用者從內容開始
                var title = document.getElementById('main-title') || document.querySelector('#main h1');
                if (title) title.focus({ preventScroll: true });
            }, 400);
        });

        if (decline) decline.addEventListener('click', function () {
            if (msg) {
                msg.textContent = '很抱歉，本網站內容涉及酒類，未滿 18 歲請勿瀏覽。即將離開本網站。';
                msg.hidden = false;
                msg.setAttribute('tabindex', '-1');
                msg.focus();
            }
            if (accept) accept.disabled = true;
            setTimeout(function () { window.location.replace('https://www.google.com/'); }, 2500);
        });
    }

    /* ---------- 手機選單 ---------- */
    function initMenu() {
        var btn = document.getElementById('menuBtn');
        var list = document.querySelector('.nav-menu ul');
        if (!btn || !list) return;

        function setOpen(open) {
            list.classList.toggle('is-open', open);
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
            btn.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
            var iOpen = btn.querySelector('.icon-open'), iClose = btn.querySelector('.icon-close');
            if (iOpen && iClose) { iOpen.toggleAttribute('hidden', open); iClose.toggleAttribute('hidden', !open); }
        }
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            setOpen(!list.classList.contains('is-open'));
        });
        document.addEventListener('click', function (e) {
            if (list.classList.contains('is-open') && !list.contains(e.target)) setOpen(false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && list.classList.contains('is-open')) { setOpen(false); btn.focus(); }
        });
        // 用 Tab 離開選單時自動收起
        list.addEventListener('focusout', function (e) {
            if (list.classList.contains('is-open') && e.relatedTarget && !list.contains(e.relatedTarget) && e.relatedTarget !== btn) setOpen(false);
        });
    }

    /* ---------- 酒款分類 ---------- */
    function initTabs() {
        var tabs = document.querySelectorAll('.tab-btn[data-filter]');
        var cards = document.querySelectorAll('.product-grid .card');
        var empty = document.getElementById('emptyState');
        var status = document.getElementById('filterStatus');
        if (!tabs.length || !cards.length) return;

        // 沒有酒款的分類隱藏、有酒款的分類顯示（新增酒款時不必手動改頁籤）
        Array.prototype.forEach.call(tabs, function (tab) {
            var f = tab.getAttribute('data-filter');
            if (f === 'all') return;
            var has = document.querySelector('.product-grid .card[data-category="' + f + '"]');
            tab.hidden = !has;
        });

        function apply(filter) {
            var shown = 0;
            Array.prototype.forEach.call(cards, function (card) {
                var match = filter === 'all' || card.getAttribute('data-category') === filter;
                card.hidden = !match;
                if (match) shown++;
            });
            if (empty) empty.hidden = shown > 0;
            return shown;
        }

        Array.prototype.forEach.call(tabs, function (tab) {
            tab.addEventListener('click', function () {
                Array.prototype.forEach.call(tabs, function (t) {
                    var on = t === tab;
                    t.classList.toggle('active', on);
                    t.setAttribute('aria-pressed', on ? 'true' : 'false');
                });
                var n = apply(tab.getAttribute('data-filter'));
                var label = tab.querySelector('.tab-zh');
                if (status) status.textContent = (label ? label.textContent : '') + '：顯示 ' + n + ' 項';
            });
        });
    }

    /* ---------- 酒款大圖 ---------- */
    function initLightbox() {
        var box = document.getElementById('image-lightbox');
        if (!box) return;
        var img = document.getElementById('lightbox-img');
        var close = box.querySelector('.lightbox-close');
        var opener = null;
        var BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

        function open(btn) {
            var small = btn.querySelector('img');
            opener = btn;
            img.src = btn.getAttribute('data-full');
            img.hidden = false;
            img.alt = small ? small.alt : '';
            box.classList.add('is-open');
            document.body.classList.add('no-scroll');
            close.focus();
        }
        function shut() {
            box.classList.remove('is-open');
            document.body.classList.remove('no-scroll');
            img.src = BLANK;
            img.hidden = true;
            if (opener) opener.focus();
        }

        Array.prototype.forEach.call(document.querySelectorAll('.card-img-wrap button.zoom'), function (btn) {
            btn.addEventListener('click', function () { open(btn); });
        });
        close.addEventListener('click', shut);
        box.addEventListener('click', function (e) { if (e.target === box) shut(); });
        box.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') shut();
            trapFocus(box, e);
        });
    }

    function init() {
        initAgeGate();
        initMenu();
        initTabs();
        initLightbox();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
