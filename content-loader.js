/* 从 Supabase app_content 读取内容；失败时回退到 data.js/页面内联数据 */
(function(){
  var s = document.currentScript;
  var key = s.dataset.key, mode = s.dataset.mode || 'data';
  var globalName = s.dataset.global, fallback = s.dataset.fallback, script = s.dataset.script;
  var SB_URL = "https://thtdzlvjgrhpzomyktlr.supabase.co";
  var SB_KEY = "sb_publishable_SR2kVXH0peBVONqTelCV-w_YFdnBXG2";
  function loadScript(src){
    return new Promise(function(res, rej){
      var el = document.createElement('script'); el.src = src;
      el.onload = function(){ res(); }; el.onerror = function(){ rej(new Error('load failed: ' + src)); };
      document.head.appendChild(el);
    });
  }
  async function getPayload(){
    var r = await fetch(SB_URL + '/rest/v1/app_content?key=eq.' + encodeURIComponent(key) + '&select=payload', {
      headers: {'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY}
    });
    if(!r.ok) throw new Error('HTTP ' + r.status);
    var rows = await r.json();
    if(!rows.length) throw new Error('empty');
    return rows[0].payload;
  }
  (async function(){
    var payload = null;
    try { payload = await getPayload(); } catch(e) {
      try { if(fallback) { await loadScript(fallback); } } catch(e2) {}
    }
    if(payload){
      if(mode === 'app'){
        window.__PAGE__ = key;
        window.__DATA__ = payload.data;
        window.__KEYS__ = payload.keys;
      } else if(mode === 'week'){
        window.__WEEK__ = payload;
        window.__WEEK_READY__ = true;
        window.dispatchEvent(new Event('weekready'));
      } else {
        window.STUDY_DATA = window.STUDY_DATA || {};
        window.STUDY_DATA[key] = payload;
        if(globalName) window[globalName] = payload;
      }
    } else if(mode === 'data' && globalName && window.STUDY_DATA){
      window[globalName] = window.STUDY_DATA[key];
    }
    if(mode === 'week') { window.__WEEK_READY__ = true; window.dispatchEvent(new Event('weekready')); return; }
    if(script){
      try { await loadScript(script); } catch(e) { console.error(e); }
    }
  })();
})();
