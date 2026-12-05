# Choral Demonstration 聖歌隊曲譜庫

V1.3 收錄《歡欣讚美27》八首曲目，提供原曲搜尋、出版試聽連結、影片預覽、JSON 匯出及 YouTube 播放清單建立。

## 部署
在 GitHub Settings → Pages → Build and deployment 選擇 Deploy from a branch，main / (root)，Save。
預定網址：https://hwh0410.github.io/Choral_Demonstration/

## YouTube 帳號串接
1. 在 Google Cloud Console 建立專案並啟用 YouTube Data API v3。
2. 設定 OAuth 同意畫面；測試模式加入自己的 Google 帳號。
3. 建立 Web application OAuth Client ID，Authorized JavaScript origins 填 https://hwh0410.github.io （無路徑）。
4. 在網站貼上 Client ID 並授權。不要提交 Client Secret、access token 或 API key 到 GitHub。
5. 授權後按「全部曲目自動搜尋」或逐首站內搜尋，試聽並確認候選影片，亦可手動貼入網址。勾選後建立清單。預設私人。
6. 若加入途中失敗，網站保留已建立清單的連結，避免重複建立。

## 限制
- 目前只提供第27集；六首影片已由使用者確認並寫入正式曲庫；其餘兩首 YouTube 影片待補。站內搜尋結果仍只是候選。
- Client ID 與影片網址儲存於本機瀏覽器，短期權杖僅保留於記憶體，匯出可備份；沒有跨裝置同步。
- OAuth 必須由使用者設定及授權，尚未進行真實帳號端到端測試。
- 不提供未授權樂譜、錄音或歌詞。

## V1.3 曲庫
- `data/catalog.json`：曲集索引（目前一冊）。
- `data/books/rejoice-praise-27.json`：八首曲目、六首正式影片與兩首 youtube_pending。網站直接載入此檔案，預設勾選六首正式影片；臨時選取不會更改 GitHub 正式資料。
- 多曲集選擇介面尚未完成。OAuth 仍為短期授權。

## YouTube 優先流程
已確認影片直接播放；待補曲目提供英文曲名與作編曲者的可編輯 YouTube 搜尋入口，不需 OAuth。出版社來源只保留於曲庫。手動補入影片可加入本次清單，但不會修改 GitHub 正式確認狀態。專案固定指示見 [PROJECT_INSTRUCTIONS.md](PROJECT_INSTRUCTIONS.md)。

## V1.4 Google Apps Script（待部署）
新版源碼位於 `gas/`，採登入者身分執行，Google 原生授權，不自行保存權杖。支援多曲集索引、頻道確認、正式影片預選及手動補入。部署步驟見 [gas/DEPLOY.md](gas/DEPLOY.md)。部署完成後將真實 `/exec` 網址寫入 `data/platform.json`，GitHub Pages 才顯示新版入口。V1.3 仍可使用；尚未完成 Google 授權、正式部署及跨帳號測試。
