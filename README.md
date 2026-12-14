# The Gentleman's Sanctuary｜紳室 官網

靜態網站，放在 GitHub，由 Netlify 自動部署。商務表單用 Netlify Forms。

## 檔案
- `index.html` 首頁、`pages/wine.html` 精選酒款、`pages/business.html` 商務合作
- `pages/business-success.html` 表單送出後頁面、`pages/privacy.html` 隱私權政策、`404.html` 找不到頁面
- `css/` 樣式、`js/age-check.js`（年齡確認，放在 head）、`js/main.js`（選單、分類、大圖）
- `images/opt/` 網站實際使用的壓縮圖片（webp + jpg，600px 寬）
- `_headers` Netlify 安全標頭、`robots.txt`、`sitemap.xml`、`site.webmanifest`

## 新增或修改酒款
1. 把新照片（建議 1080×1350）放進 `images/`，再做一張 600px 寬的 `images/opt/編號-600.webp` 和 `-600.jpg`。
2. 在 `pages/wine.html` 複製一張 `<li class="card">`，改分類（data-category）、圖片、產地、名稱、價格、LINE 詢問連結。產地一律用全大寫，例如 `ISLAS CANARIAS, SPAIN`。
3. 沒有酒款的分類頁籤會自動隱藏，有酒款就會出現。
4. 換照片時請用新檔名（圖片會快取 7 天）。
5. 中文字型只下載網站上用到的字。新增了網站上沒出現過的中文字時，那幾個字會先用系統字顯示；可以請 Claude 重新產生字型清單。

## 可刪除的舊檔（目前網頁已沒有使用）
`images/LINE.png`、`images/ai-logo.jpg`、`images/ai-logo40.jpg`、`images/ai-logo640.jpg`、`images/intimacy.jpg`、`images/home-back.jpg`、`images/logo.png`（575 KB）。
品牌標誌原檔（`logo-*.png`、`logg-straight-blue.png`）可保留在設計資料夾，網站本身沒有用到。

## 請保留的檔案
- `images/10.jpg`、`images/12.jpg` 這類以數字命名的酒款原圖：點酒款照片放大時用的是原圖，不能刪。
- `images/opt/og-image.jpg`：分享到 LINE、Facebook 時顯示的預覽圖（含法定警語），換品牌圖時要一起更新。

## 年齡驗證的天數
目前通過一次可保留 30 天，天數寫在 `js/age-check.js`（`30 * 24 * 60 * 60 * 1000`）。儲存的名稱 `ageVerifiedAt` 在 `js/age-check.js` 和 `js/main.js` 各出現一次，要改名時兩個檔案都要改。

## 更換首頁背景圖（例如換成 Canva 做的圖）
1. **構圖：** 首頁中間有一塊深色文字框，會蓋住大部分背景。重要的畫面放正中央、不要靠邊，圖上不要放文字；手機上只看得到圖片中間的一條。
2. **尺寸與格式：** 在 Canva 做橫式、寬約 1920px 的圖，下載成 JPG。Canva 不能直接下載 WebP，可以用 squoosh.app 轉成 WebP，或請 Claude 代為轉檔。WebP 盡量在 150 KB 以內，JPG 在 300 KB 以內（JPG 只給不支援 WebP 的舊瀏覽器用）。
3. **用新檔名：** 圖片會快取 7 天，如果直接覆蓋舊檔，舊訪客最多 7 天內仍會看到舊圖。所以請把兩個檔案都用新名稱，例如 `images/opt/home-back-2.webp` 和 `images/opt/home-back-2.jpg`，再把 `css/home.css` 第 6–7 行和 `index.html` 裡 preload 的檔名改成新檔名。
4. **告訴 Claude：** 網頁是由產生器做出來的，換完請告訴 Claude 同步更新，否則下次重新產生時 preload 會變回舊檔名。
5. **授權：** 確認 Canva 圖片可以用在商業網站。
