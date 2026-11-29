# 工程作品集｜融合版

## 線上網站

**[開啟作品集 → https://williamtsai1227.github.io/portfolio/](https://williamtsai1227.github.io/portfolio/)**

[GitHub 原始碼](https://github.com/WilliamTsai1227/portfolio)

以 `editorial-dark-1440` 粗體暗色首屏為主，融合雙欄大型作品展示。React 19 / Vite 6，無外部字型下載，保留明暗切換及 reduced-motion。

## 開發與部署

```sh
npm ci
npm run dev
npm run build
npm run preview
```

`vite.config.js` 使用相對 base，適用 GitHub Pages repo 子路徑。編輯 `src/main.jsx`、`src/style.css` 及 `src/content.json`。Node 22 建議用於正式 CI。

產品封面為原創 CSS 視覺，不是產品截圖；收到實際截圖後應替換封面並移除「非產品介面」標籤。後續經歷與公開內容變更仍需本人發布前核准。網站已透過 `.github/workflows/pages.yml`，由 GitHub Actions 發布至 [GitHub Pages](https://williamtsai1227.github.io/portfolio/)。

## 本輪驗證

- Production build 成功。
- `tests/blend_check.py`：兩主題 × 320/375/768/1440、三案展開無水平溢出；明暗持久偏好、頁籤鍵盤箭頭、手機選單、reduced-motion、repo 子路徑成功；無 runtime exception。
- axe 六次掃描 0 violations，各有 1 項 color-contrast incomplete，仍需人工複核。
- `tests/gallery_check.py`：375/1440 新作品卡點擊導向正確頁籤及無溢出，截圖已目視。
- summary Enter 仍未成功驗證；真實桌面按 Enter 也未觀察到展開，本輪不宣稱鍵盤完整通過。
- 本輪未重跑後端專案測試。

測試需現有 Chromium CDP 9222 預覽頁 localhost:4200、Python websocket-client；axe 檔 `/tmp/portfolio-axe.js`。紀錄見 `docs/validation-blend.json`（由舊腳本改寫，本輪日期 2026-11-29）。

## 已授權的發布方式

公開 repo：`WilliamTsai1227/portfolio`。推送 `main` 或手動執行 Pages workflow 即建置及發布；不影響既有根目錄舊站。此站為靜態作品集，無金鑰或伺服器端程式。
