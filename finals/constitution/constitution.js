const C = window.CONSTITUTION_DATA;
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const typeName = {noun:'名词解释', short:'简答题', essay:'论述题'};

function renderCards() {
  $('cardsBox').innerHTML = C.chapters.map(ch => `
    <div class="chapter">
      <div class="chapter-head">${esc(ch.title)}</div>
      ${ch.cards.map(c => `<details class="know"><summary>${esc(c.term)}</summary>
        <div class="know-def">${esc(c.definition)}</div>
        <ul>${c.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
      </details>`).join('')}
    </div>`).join('');
}
function renderQuestions() {
  const groups = ['noun','short','essay'];
  $('questionsBox').innerHTML = groups.map(type => {
    const list = [];
    C.chapters.forEach(ch => ch.questions.filter(q => q.type === type).forEach(q => list.push({...q, chapter: ch.id})));
    if (!list.length) return '';
    return `<div class="chapter"><div class="chapter-head">${typeName[type]} · ${list.length} 道</div>` +
      list.map((q, i) => `<div class="qcard" data-q="${type}-${i}">
        <div class="qstem"><span class="badge">${esc(q.chapter)}</span> ${esc(q.prompt)}</div>
        <button class="reveal" data-target="ans-${type}-${i}">显示答题要点 / 参考答案</button>
        <div class="qanswer" id="ans-${type}-${i}" style="display:none">
          <div><b>关键词：</b>${q.points.map(p => `<span class="tag">${esc(p)}</span>`).join('')}</div>
          <div style="margin-top:6px"><b>参考答案：</b>${esc(q.answer)}</div>
        </div>
      </div>`).join('') + '</div>';
  }).join('');
  $('questionsBox').querySelectorAll('.reveal').forEach(btn => {
    btn.onclick = () => {
      const el = $(btn.dataset.target);
      const show = el.style.display === 'none';
      el.style.display = show ? 'block' : 'none';
      btn.textContent = show ? '收起答案' : '显示答题要点 / 参考答案';
    };
  });
}
function renderCases() {
  const cases = [];
  C.chapters.forEach(ch => ch.cases.forEach(c => cases.push({...c, chapter: ch.id})));
  $('casesBox').innerHTML = cases.map((c, i) => `<div class="case">
    <div class="chapter-head">${esc(c.chapter)} · 案例分析 ${i+1}：${esc(c.title)}</div>
    <div class="case-material">${esc(c.material)}</div>
    <div class="case-q"><b>问题：</b>${c.questions.map(x => esc(x)).join('；')}</div>
    <button class="reveal" data-target="case-${i}">先自己写，再看考点/框架</button>
    <div class="qanswer" id="case-${i}" style="display:none">
      <div><b>涉及考点：</b>${c.issues.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>
      <div style="margin-top:6px"><b>答题框架：</b>${esc(c.framework)}</div>
      <div style="margin-top:6px"><b>参考要点：</b>${esc(c.reference)}</div>
    </div>
  </div>`).join('');
  $('casesBox').querySelectorAll('.reveal').forEach(btn => {
    btn.onclick = () => {
      const el = $(btn.dataset.target);
      const show = el.style.display === 'none';
      el.style.display = show ? 'block' : 'none';
      btn.textContent = show ? '收起考点 / 框架' : '先自己写，再看考点/框架';
    };
  });
}
renderCards();
renderQuestions();
renderCases();
