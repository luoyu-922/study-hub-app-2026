const HW = window.HOMEWORK_DATA;
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function fmtMathEscape(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function fmtMathHTML(s, alreadyHtml){
  var t = alreadyHtml ? String(s == null ? '' : s) : fmtMathEscape(s);
  function clean(x){ return String(x).replace(/^\(|\)$/g, '').replace(/^\[|\]$/g, ''); }
  function lims(lo, up){ return '<span class="intlims"><span class="intup">' + clean(up) + '</span><span class="intlo">' + clean(lo) + '</span></span>'; }
  t = t.replace(/∫_(\[[^\]]+\]|\([^)]+\)|[^\s^_]+)\^(\[[^\]]+\]|\([^)]+\)|[^\s,，。;；<]+)/g, function(m, lo, up){
    return '<span class="intop">∫' + lims(lo, up) + '</span>';
  });
  t = t.replace(/\[([^\]]+)\]_(\[[^\]]+\]|\([^)]+\)|[^\s^_]+)\^(\[[^\]]+\]|\([^)]+\)|[^\s,，。;；<]+)/g, function(m, base, lo, up){
    return '<span class="intop">[' + base + ']' + lims(lo, up) + '</span>';
  });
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
    const math = a.math.map((q, i) => {
      const opts = (q.options || []).length ? `<div class="opts-text">${q.options.map(o => `<div>${fmtMathHTML(o)}</div>`).join('')}</div>` : '';
      return `<div class="hw-q"><div class="qmeta">${esc(q.type === 'choice' ? '选择' : '填空')} · ${esc(q.kp || '')}</div><div class="stem">${i+1}. ${fmtMathHTML(q.stem)}</div>${opts}</div>`;
    }).join('');
    const ans = a.mathAnswers.map((x, i) => `<div class="ans-row"><b>${i+1}. 答案：${fmtMathHTML(x.answer)}</b><div class="muted">${fmtMathHTML(x.solution)}</div></div>`).join('');
    const cans = a.cAnswer ? `<div class="ans-row"><b>C 参考程序</b><pre>${esc(a.cAnswer.answer || '')}</pre><div class="muted">${esc(a.cAnswer.solution || '')}</div></div>` : '';
    return `<div class="hw-card" id="hw-${a.id}">
      <div class="hw-head"><b>作业 ${a.id}</b><label class="done-label"><input type="checkbox" id="done-${a.id}"> 已完成</label></div>
      <div class="hw-sub">高数 5 题 + C 语言情景编程 1 题</div>
      <h3>一、高数</h3>${math}
      <h3>二、C 语言情景编程</h3><div class="cstem">${esc(a.c.stem)}</div>
      <details><summary>查看参考答案</summary>${ans}${cans}</details>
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
