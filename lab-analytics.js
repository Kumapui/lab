/* =====================================================================
   lab 共通アクセス解析（Google Analytics 4）

   ■ 新しい作品での使い方：<head> にこの1行を入れるだけ
     <script defer src="../lab-analytics.js" data-game="作品名（半角英数）"></script>
     → 訪問者数・ページビュー・流入元・端末・滞在時間が自動で計測される
     （ゲームでないページは data-game を省略してよい）

   ■ ゲームの記録（window.labTrack があるときだけ呼ぶ）
     labTrack.start()                 プレイ開始
     labTrack.start({retry:true})     リトライ（開始＋リトライの両方を記録）
     labTrack.end({score:120, play_time:34, distance:80})               ゲームオーバー
     labTrack.end({score:120, play_time:34, distance:80, clear:true})   ＋クリア
     labTrack.quit()                  途中でやめた（記録せず次の開始に備える）
     labTrack.event('名前',{…})       その他の自由な記録

   ※ 1プレイにつき開始・終了は1回ずつしか送らない（重複防止）
   ===================================================================== */
(function(){
  var GA_ID='G-VWVTJG2LVT';
  var HOST='kumapui.github.io';           // 公開サイト以外（手元での確認など）では送信しない
  if(window.labTrack)return;              // 二重に読み込まれても1回だけ動かす

  var me=document.currentScript,game=me&&me.getAttribute('data-game');
  var on=location.hostname===HOST,playing=false;
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments)}
  function send(name,params){
    if(!on)return;
    var p={},k;if(game)p.game_name=game;
    for(k in params||{})p[k]=params[k];
    gtag('event',name,p);
  }

  window.labTrack={
    event:send,
    start:function(o){
      if(playing)return;playing=true;
      send('game_start');
      if(o&&o.retry)send('game_retry');
    },
    end:function(o){
      if(!playing)return;playing=false;
      var p={},k;for(k in o||{})if(k!=='clear')p[k]=o[k];
      send('game_over',p);
      if(o&&o.clear)send('game_clear',p);
    },
    quit:function(){playing=false}
  };

  if(!on)return;
  gtag('js',new Date());
  gtag('config',GA_ID);
  // ページの読み込みを優先し、終わってからGoogleのスクリプトを読む（それまでの記録はためておいて後で送る）
  function load(){setTimeout(function(){
    var s=document.createElement('script');s.async=true;
    s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(s);
  },500)}
  if(document.readyState==='complete')load();else addEventListener('load',load);
})();
