# 蔡廷威 William Tsai — Portfolio

AI Backend Engineer 個人網站。現任永豐商業銀行生成式 AI 工程師。

**Live (after deploy):** https://williamtsai1227.github.io/portfolio/

- 中文：`/portfolio/`
- English：`/portfolio/en/`

Astro + TypeScript + Tailwind 的靜態站，以 GitHub Actions 發布到 GitHub Pages。視覺為招募友善的雙欄配置：左側固定身分與聯絡資訊，右側為經歷與專案。

本站內容只使用已確認的履歷事實，不含電話，也不包含履歷中標為「待補／待確認」的數字。

## 本機開發

需要 Node 22+。

```sh
npm ci
npm run dev
npm run build
npm run preview
```

`astro.config.mjs` 的 `base` 為 `/portfolio/`，與 GitHub Pages 子路徑一致。

## 部署

推送 `main` 或手動執行 `.github/workflows/pages.yml` 即可建置並發布。正式 CI 建議使用 Node 22。產出目錄為 `dist/`。

在授權推送之後，可從這個 repo 的 `astro-rebuild` 分支合併並推送（請先由本人確認內容）：

```sh
cd /workspace/portfolio-site/new
git status
# 若尚未提交：
# git add -A
# git commit -m "Rebuild portfolio with Astro, bilingual recruiter-scan layout"

# 先推新分支，開 PR 或確認後再合併到 main：
git push -u origin astro-rebuild

# 若已確認要直接更新 GitHub Pages（推 main 會觸發 workflow）：
# git checkout main
# git merge astro-rebuild
# git push origin main
```

請不要在未授權時推送。

## 內容來源與缺漏

- 文案依 `/workspace/resume/revised/蔡廷威_AI_Backend_Engineer_履歷_改寫版.md`。
- 現有 104 履歷 PDF 都含電話，因此網站暫不提供履歷下載。
- 尚未放入產品真實截圖；架構圖為公開層級的示意 SVG。
- 永豐雲 Chat 的使用量、RAGAS 分數、ETL 文件量等仍待本人確認後再補。

Layout and information architecture are inspired by recruiter-scan developer portfolios such as [Brittany Chiang](https://brittanychiang.com/). The code is original and not copied from that repository.
