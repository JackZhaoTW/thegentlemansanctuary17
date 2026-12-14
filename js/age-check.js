/* 已確認年滿 18 歲（30 天內）的訪客，在畫面出現前加上 age-ok，年齡視窗就不會閃一下 */
(function () {
    try {
        var KEY = 'ageVerifiedAt';
        // 舊版只記錄 ageVerified=true（沒有期限），轉成新格式，舊訪客不必重新確認
        if (localStorage.getItem('ageVerified') === 'true') {
            localStorage.setItem(KEY, String(Date.now()));
            localStorage.removeItem('ageVerified');
        }
        var t = parseInt(localStorage.getItem(KEY), 10);
        if (t && (Date.now() - t) < 30 * 24 * 60 * 60 * 1000) {
            document.documentElement.classList.add('age-ok');
        }
    } catch (e) { /* 瀏覽器不允許儲存時，每次都顯示年齡確認 */ }
})();
