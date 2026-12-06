// ================= 分類篩選（供 wine.html 的 onclick 呼叫，必須放在全域） =================
function filterCategory(category, btnElement) {
    // 1. 頁籤按鈕高亮
    var buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(function (btn) { btn.classList.remove('active'); });
    if (btnElement) btnElement.classList.add('active');

    // 2. 卡片顯示與隱藏
    var cards = document.querySelectorAll('.card');
    cards.forEach(function (card) {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.classList.remove('hide');
        } else {
            card.classList.add('hide');
        }
    });
}

document.addEventListener("DOMContentLoaded", function () {

    // ================= 年齡驗證 =================
    var ageModal = document.getElementById("age-modal");
    var btnAccept = document.getElementById("btn-accept");
    var btnDecline = document.getElementById("btn-decline");

    if (ageModal && btnAccept && btnDecline) {
        var verified = false;
        try {
            // Safari 無痕模式或封鎖網站資料時，localStorage 可能丟出例外
            verified = localStorage.getItem("ageVerified") === "true";
        } catch (e) {}

        if (verified) {
            ageModal.style.display = "none";
        } else {
            // 彈窗顯示期間，鎖住背景捲動
            document.body.classList.add("no-scroll");
        }

        btnAccept.addEventListener("click", function () {
            try { localStorage.setItem("ageVerified", "true"); } catch (e) {}

            ageModal.style.opacity = "0";
            ageModal.style.pointerEvents = "none";
            document.body.classList.remove("no-scroll");
            setTimeout(function () {
                ageModal.style.display = "none";
            }, 400);
        });

        btnDecline.addEventListener("click", function () {
            alert("非常抱歉，依據相關法規，未滿 18 歲請勿瀏覽本網站。");
            window.location.href = "https://www.google.com";
        });
    }

    // ================= 大圖 Lightbox（僅 wine.html 有） =================
    var lightbox = document.getElementById("image-lightbox");
    var lightboxImg = document.getElementById("lightbox-img");
    var closeBtn = document.querySelector(".lightbox-close");

    if (lightbox && lightboxImg && closeBtn) {
        var closeLightbox = function () {
            lightbox.style.display = "none";
            lightboxImg.removeAttribute("src");
        };

        document.querySelectorAll(".product-grid img").forEach(function (img) {
            img.addEventListener("click", function () {
                // 沒有圖片來源的卡片不開啟預覽
                if (!this.getAttribute("src")) return;
                lightboxImg.src = this.currentSrc || this.src;
                lightbox.style.display = "flex";
            });
        });

        closeBtn.addEventListener("click", closeLightbox);

        lightbox.addEventListener("click", function (e) {
            if (e.target !== lightboxImg) closeLightbox();
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") closeLightbox();
        });
    }

    // ================= 手機版選單 =================
    var menuBtn = document.getElementById("menuBtn");
    var navList = document.querySelector(".top-header-wrap header .nav-menu ul");

    if (menuBtn && navList) {
        menuBtn.addEventListener("click", function () {
            var isOpen = navList.classList.toggle("is-open");
            menuBtn.setAttribute("aria-expanded", String(isOpen));
        });
    }
});