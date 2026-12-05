# Choral Demonstration 聖歌隊曲譜庫

V1.2 收錄《歡欣讚美27》八首曲目，提供原曲搜尋、出版試聽連結、影片預覽、JSON 匯出及 YouTube 播放清單建立。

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
- 目前只提供第27集；六首影片已由使用者確認並寫入正式曲庫；其餘兩首保留原版試聽。站內搜尋結果仍只是候選。
- Client ID 與影片網址儲存於本機瀏覽器，短期權杖僅保留於記憶體，匯出可備份；沒有跨裝置同步。
- OAuth 必須由使用者設定及授權，尚未進行真實帳號端到端測試。
- 不提供未授權樂譜、錄音或歌詞。

## V1.2 曲庫
- `data/catalog.json`：曲集索引（目前一冊）。
- `data/books/rejoice-praise-27.json`：八首曲目、六首正式影片與兩首 audio_only。網站直接載入此檔案，預設勾選六首正式影片；臨時選取不會更改 GitHub 正式資料。
- 多曲集選擇介面尚未完成。OAuth 仍為短期授權。
