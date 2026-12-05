const ROOT = 'https://raw.githubusercontent.com/hwh0410/Choral_Demonstration/main/data/';
const SCOPES = ['https://www.googleapis.com/auth/youtube.force-ssl','https://www.googleapis.com/auth/script.external_request'];
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index').setTitle('聖歌隊曲譜庫 V1.4').addMetaTag('viewport','width=device-width,initial-scale=1');
}
function readJson_(path) {
  const r = UrlFetchApp.fetch(ROOT+path,{muteHttpExceptions:true});
  if(r.getResponseCode()!==200) throw new Error('曲庫讀取失敗：HTTP '+r.getResponseCode());
  return JSON.parse(r.getContentText());
}
function getCatalog() {
  const c=readJson_('catalog.json');
  return c.books.map(b=>({id:b.id,title:b.title,publisher:b.publisher}));
}
function getBook(id) {
  const b=readJson_('catalog.json').books.find(b=>b.id===id);
  if(!b || !/^books\/[a-z0-9-]+\.json$/.test(b.path)) throw new Error('未知曲集');
  const data=readJson_(b.path);
  return {id:data.id,title:data.title,publisher:data.publisher,tracks:data.tracks.map(t=>({number:t.number,page:t.page,chinese:t.chinese,taiwanese:t.taiwanese,english:t.english,author:t.author,occasion:t.occasion,status:t.status,videoId:t.status==='user_confirmed'&&/^[A-Za-z0-9_-]{11}$/.test(t.videoId||'')?t.videoId:null,searchQuery:t.searchQuery||t.english+' '+t.author}))};
}
function getChannel() {
  ScriptApp.requireScopes(ScriptApp.AuthMode.FULL, SCOPES);
  const c=(YouTube.Channels.list('snippet',{mine:true}).items||[])[0];
  if(!c) throw new Error('目前登入帳號沒有可用 YouTube 頻道，請先前往 YouTube 建立或選擇頻道。');
  return {id:c.id,title:c.snippet.title};
}
function createPlaylist(req) {
  ScriptApp.requireScopes(ScriptApp.AuthMode.FULL, SCOPES);
  if(!req || typeof req.title!=='string' || !req.title.trim() || req.title.trim().length>150 || !['private','unlisted','public'].includes(req.privacy) || !Array.isArray(req.ids) || !req.ids.length || req.ids.length>100 || req.ids.some(x=>typeof x!=='string'||!/^[A-Za-z0-9_-]{11}$/.test(x))) throw new Error('播放清單參數不正確');
  const channel=getChannel();
  if(req.channelId!==channel.id) throw new Error('目前 YouTube 頻道已變更，請重新整理並確認。');
  const lock=LockService.getUserLock();
  if(!lock.tryLock(1000)) throw new Error('已有操作進行中，請勿重複提交。');
  let result={id:null,added:0,total:req.ids.length,error:null};
  try {
    const p=YouTube.Playlists.insert({snippet:{title:req.title.trim(),description:'Choral Demonstration · 原曲示範'},status:{privacyStatus:req.privacy}},'snippet,status');
    result.id=p.id;
    for(const id of req.ids){
      YouTube.PlaylistItems.insert({snippet:{playlistId:p.id,resourceId:{kind:'youtube#video',videoId:id}}},'snippet');
      result.added++;
    }
  } catch(e) { result.error=String(e.message||e); }
  finally { lock.releaseLock(); }
  return result;
}
