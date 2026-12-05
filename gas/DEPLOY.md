# V1.4 Google Apps Script 部署指南

本版不使用 Render、Sheets 或自行保存 OAuth token。GAS HTML Service 與 google.script.run 負責後端操作。每位使用者以自己的 Google / YouTube 頻道建立清單。GitHub Pages 的 V1.3 保留作備援。

## 一次性部署
1. 打開 https://script.google.com/home/projects/create ，建立獨立專案 Choral Demonstration。
2. 將 gas/Code.gs 完整內容貼入編輯器的 Code.gs。
3. 新增 HTML 檔，名稱 Index，貼入 gas/Index.html 全部內容。
4. 專案設定勾選「在編輯器中顯示 appsscript.json 資訊清單檔案」，回編輯器以 gas/appsscript.json 取代內容並儲存。此 manifest 已啟用 YouTube v3 進階服務；若 UI 未顯示服務，於服務 + 加入 YouTube Data API v3（識別名稱 YouTube）。
5. 預設 Apps Script Cloud 專案通常隨進階服務啟用 API；若使用標準 Cloud 專案，先於專案啟用 YouTube Data API v3，配置 OAuth Audience、測試使用者及必要的 OAuth 驗證。不要將專案憑證貼到 GitHub。
6. 部署 → 新增部署作業 → 網頁應用程式。執行身分必選「存取網頁應用程式的使用者」，絕不可選「我」。存取權選「任何擁有 Google 帳戶的使用者」（非匿名）；選項依帳戶及 Workspace 政策而異。
7. 按部署，使用 Google 原生授權。複製 /exec 網址給 ChatGPT，更新 data/platform.json 的 gasWebAppUrl；不要提交任何 token、secret 或私人資料。
8. 開啟 /exec，確認顯示的 YouTube 頻道是自己的，再建立私人測試清單。使用另一個授權 Google 帳戶再測一次，確認兩個清單分別屬於自己的頻道。完成後才把新版當正式入口。

## 注意
- 不需自行輸入 Client ID 或保存 refresh token，但 Google 仍可能要求重新授權。
- 未加入 Sheets 白名單；每人僅操作自身授權頻道，共用專案配額。公開部署前檢查 OAuth 驗證要求、未驗證應用使用者上限及帳戶政策。
- GAS 前端直接使用 google.script.run，不依賴跨網域 fetch；曲庫由 GAS 後端讀取 GitHub 公開 JSON。支持 catalog.json 多曲集。
- 待補曲目提供可編輯 YouTube 搜尋與手動補入；不自動修改正式曲庫。
- API 途中失敗保留已建清單連結，避免盲目重試。若連線中斷，先到 YouTube 確認是否建立。
- 部署者須自行完成 Google 帳號同意與首次授權。本次只有源碼提交與語法檢查，未進行真實 Google 授權或跨帳號測試。
