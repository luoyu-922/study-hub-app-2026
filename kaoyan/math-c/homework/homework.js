const HW = window.HOMEWORK_DATA;
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function fmtMathEscape(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function fmtMathHTML(s, alreadyHtml){
  var t = alreadyHtml ? String(s == null ? '' : s) : fmtMathEscape(s);
  var tags = [];
  if(alreadyHtml){
    t = t.replace(/<[^>]+>/g, function(m){ tags.push(m); return '\u0001' + (tags.length - 1) + '\u0001'; });
  }
  var supMap = {'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9'};
  t = t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, function(m){
    var neg = m.indexOf('⁻') >= 0;
    var digits = m.split('').filter(function(ch){ return supMap[ch] != null; }).map(function(ch){ return supMap[ch]; }).join('');
    if(!digits) return m;
    return '^' + (neg ? '(-' + digits + ')' : (digits.length === 1 ? digits : '(' + digits + ')'));
  });
  function clean(x){
    x = String(x || '').trim();
    if((x.charAt(0) === '(' && x.charAt(x.length - 1) === ')') || (x.charAt(0) === '[' && x.charAt(x.length - 1) === ']')) x = x.slice(1, -1);
    return x.trim();
  }
  function fracOK(a, b){
    var aa = clean(a), bb = clean(b);
    if(!aa || !bb) return false;
    if(/[\u4e00-\u9fff]/.test(aa + bb)) return false;
    if(/^[A-Z]$/.test(aa) && /^[A-Z]$/.test(bb)) return false;
    if(/^(true|false|and|or|not|yes|no|pass|fail)$/i.test(aa) || /^(true|false|and|or|not|yes|no|pass|fail)$/i.test(bb)) return false;
    return true;
  }
  var ATOM = '(?:\\([^()]*\\)|\\[[^\\]]*\\]|[A-Za-z0-9π∞+\\-−][A-Za-z0-9π∞^()\\-−]*)';
  var fracRe = new RegExp('(' + ATOM + ')\\s*/\\s*(' + ATOM + ')', 'g');
  t = t.replace(fracRe, function(m, a, b){
    if(!fracOK(a, b)) return m;
    return '<span class="tfrac"><span class="tnum">' + clean(a) + '</span><span class="tden">' + clean(b) + '</span></span>';
  });

  function wrapRadicals(txt){
    var out = '', i = 0;
    while(i < txt.length){
      if(txt.charAt(i) !== '√'){ out += txt.charAt(i); i++; continue; }
      var j = i + 1;
      while(txt.charAt(j) === ' ') j++;
      if(txt.charAt(j) === '('){
        var depth = 0, k = j;
        for(; k < txt.length; k++){
          if(txt.charAt(k) === '(') depth++;
          else if(txt.charAt(k) === ')'){ depth--; if(depth === 0) break; }
        }
        if(k < txt.length){
          var inner = wrapRadicals(txt.slice(j + 1, k));
          out += '<span class="sqrt"><span class="sqrt-sign">√</span><span class="sqrt-body">' + inner + '</span></span>';
          i = k + 1;
          continue;
        }
      }
      var m = /^[A-Za-z0-9π∞]+(?:\^\([^)]*\)|\^[A-Za-z0-9]+)?/.exec(txt.slice(j));
      if(m){
        out += '<span class="sqrt"><span class="sqrt-sign">√</span><span class="sqrt-body">' + m[0] + '</span></span>';
        i = j + m[0].length;
      } else {
        out += '√'; i++;
      }
    }
    return out;
  }

  function lims(lo, up){
    return '<span class="intlims"><span class="intup">' + clean(up) + '</span><span class="intlo">' + clean(lo) + '</span></span>';
  }
  t = wrapRadicals(t);
  t = t.replace(/\blim\s*(?:\(([^()]*)\)|_\{([^{}]+)\}|_([A-Za-z0-9]))/g, function(m, a, b, c){
    var sub = a || b || c || '';
    return '<span class="limop">lim<span class="limsub">' + sub + '</span></span>';
  });

  t = t.replace(/∫_(\[[^\]]+\]|\([^)]+\)|[^\s^_]+)\^(\[[^\]]+\]|\([^)]+\)|[^\s,，。;；<]+)/g, function(m, lo, up){
    return '<span class="intop">∫' + lims(lo, up) + '</span>';
  });
  t = t.replace(/\[([^\]]+)\]_(\[[^\]]+\]|\([^)]+\)|[^\s^_]+)\^(\[[^\]]+\]|\([^)]+\)|[^\s,，。;；<]+)/g, function(m, base, lo, up){
    return '<span class="intop">[' + base + ']' + lims(lo, up) + '</span>';
  });
  t = t.replace(/\^(\[[^\]]*\]|\([^()]*\)|[A-Za-z0-9π∞+\-−]+)/g, function(m, e){
    var inner = e;
    if(inner.charAt(0) === '(' && inner.charAt(inner.length - 1) === ')') inner = inner.slice(1, -1);
    inner = inner.replace(/\^(\[[^\]]*\]|\([^()]*\)|[A-Za-z0-9π∞+\-−]+)/g, function(m2, e2){
      var inner2 = e2;
      if(inner2.charAt(0) === '(' && inner2.charAt(inner2.length - 1) === ')') inner2 = inner2.slice(1, -1);
      return '<sup class="exp">' + inner2 + '</sup>';
    });
    return '<sup class="exp">' + inner + '</sup>';
  });
  t = t.replace(/\u0001(\d+)\u0001/g, function(m, i){ return tags[+i] || ''; });
  return t;
}
const KEY = 'homework_done_' + HW.week;

function doneSet() {
  try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (e) { return new Set(); }
}
function saveDone(set) { localStorage.setItem(KEY, JSON.stringify([...set])); refreshProgress(); }
function refreshProgress() {
  const set = doneSet();
  $('progress').textContent = `完成 ${set.size}/${HW.assignments.length}`;
  HW.assignments.forEach(a => {
    const box = $('done-' + a.id);
    if (box) box.checked = set.has(a.id);
    const card = $('hw-' + a.id);
    if (card) card.classList.toggle('done', set.has(a.id));
  });
}

function render() {
  $('weekInfo').innerHTML = `<b>第${String(HW.week).padStart(2,'0')}周作业</b> · ${esc(HW.date)} 发布<br><span class="muted">截止：${esc(HW.deadline)} · 周一至周五任选 3 天，每份约 40–60 分钟</span>`;
  $('hwList').innerHTML = HW.assignments.map(a => {
    const typeLabel = t => ({choice:'选择', fill:'填空', calc:'计算', code_read:'读程序', code_write:'编程'}[t] || '题');
    const renderQ = (q, i) => {
      const opts = (q.options || []).length ? `<div class="opts-text">${q.options.map(o => `<div>${fmtMathHTML(o)}</div>`).join('')}</div>` : '';
      return `<div class="hw-q"><div class="qmeta">${esc(typeLabel(q.type))} · ${esc(q.kp || '')}</div><div class="stem">${i+1}. ${fmtMathHTML(q.stem)}</div>${opts}</div>`;
    };
    const math = a.math.map(renderQ).join('');
    const review = (a.review || []).map(renderQ).join('');
    const ans = a.mathAnswers.map((x, i) => `<div class="ans-row"><b>${i+1}. 答案：${fmtMathHTML(x.answer)}</b><div class="muted">${fmtMathHTML(x.solution)}</div></div>`).join('');
    const rans = (a.reviewAnswers || []).map((x, i) => `<div class="ans-row"><b>复习${i+1} 答案：${fmtMathHTML(x.answer)}</b><div class="muted">${fmtMathHTML(x.solution)}</div></div>`).join('');
    const cans = a.cAnswer ? `<div class="ans-row"><b>C 参考程序</b><pre>${esc(a.cAnswer.answer || '')}</pre><div class="muted">${esc(a.cAnswer.solution || '')}</div></div>` : '';
    return `<div class="hw-card" id="hw-${a.id}">
      <div class="hw-head"><b>作业 ${a.id}</b><label class="done-label"><input type="checkbox" id="done-${a.id}"> 已完成</label></div>
      <div class="hw-sub">高数 5 题 + C 语言情景编程 1 题${(a.review && a.review.length) ? ' + 错题复习 ' + a.review.length + ' 题' : ''}</div>
      <h3>一、高数</h3>${math}
      <h3>二、C 语言情景编程</h3><div class="cstem">${esc(a.c.stem)}</div>
      ${(a.review && a.review.length) ? '<h3>三、错题复习（' + a.review.length + ' 题）</h3>' + review : ''}
      <details><summary>查看参考答案</summary>${ans}${rans}${cans}</details>
      <button class="reveal" data-id="${a.id}">展开/收起参考答案</button>
    </div>`;
  }).join('');
  $('hwList').querySelectorAll('.reveal').forEach(btn => {
    btn.onclick = () => { const d = btn.previousElementSibling; const show = d.open; d.open = !show; };
  });
  HW.assignments.forEach(a => {
    const box = $('done-' + a.id);
    if (box) box.onchange = () => {
      const set = doneSet();
      box.checked ? set.add(a.id) : set.delete(a.id);
      saveDone(set);
    };
  });
  refreshProgress();
}
render();
