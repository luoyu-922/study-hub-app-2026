const P = window.POLICE_DATA.chapter;
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function renderMap() {
  $('mapBox').innerHTML = P.sections.map(sec => `<div class="sec-map"><div class="sec-title">${esc(sec.title)}</div><div class="subs">${sec.subs.map(s => `<div class="sub-line">${esc(s)}</div>`).join('')}</div></div>`).join('');
}
function renderCards() {
  $('cardsBox').innerHTML = P.cards.map((c, i) => `<details class="know"><summary><span class="badge">${esc(c.section)}</span>${esc(c.title)}</summary><div class="know-body">${esc(c.body)}</div><div class="points">${c.points.map(p => `<span class="tag">${esc(p)}</span>`).join('')}</div></details>`).join('');
}
function checkInputHtml(c, i) {
  if (c.type === 'fill') return `<input class="check-input" id="check-${i}" placeholder="填写答案">`;
  if (c.type === 'fill2') {
    const parts = String(c.q).split('____');
    return '<div class="fill2-q">' + parts.map((part, j) => esc(part) + (j < parts.length - 1 ? `<input class="check-input check-inline" id="check-${i}-${j}" placeholder="空${j + 1}">` : '')).join('') + '</div>';
  }
  if (c.type === 'judge') return `<div class="opts"><label class="opt"><input type="radio" name="check-${i}" value="对"><span>对</span></label><label class="opt"><input type="radio" name="check-${i}" value="错"><span>错</span></label></div>`;
  return `<div class="opts">${c.options.map((o, j) => `<label class="opt"><input type="radio" name="check-${i}" value="${'ABCD'[j]}"><span>${'ABCD'[j]}. ${esc(o)}</span></label>`).join('')}</div>`;
}
function renderChecks() {
  $('checkBox').innerHTML = P.checks.map((c, i) => {
    let qHtml;
    if (c.type === 'fill2') {
      const parts = String(c.q).split('____');
      qHtml = '<div class="check-q fill2-q"><b>' + (i + 1) + '.</b> ' + parts.map((part, j) => esc(part) + (j < parts.length - 1 ? `<input class="check-input check-inline" id="check-${i}-${j}" placeholder="空${j + 1}">` : '')).join('') + '</div>';
    } else {
      qHtml = `<div class="check-q"><b>${i + 1}.</b> ${esc(c.q)}</div>`;
    }
    const inputHtml = c.type === 'fill2' ? '' : checkInputHtml(c, i);
    return `<div class="check">${qHtml}${inputHtml}<div class="check-result" id="result-${i}"></div></div>`;
  }).join('');
}
function normCheck(s) { return String(s == null ? '' : s).trim().replace(/\s/g, '').replace(/[，,。；;]/g, ''); }
function gradeChecks() {
  let score = 0;
  P.checks.forEach((c, i) => {
    let correct = false;
    let extra = '';
    if (c.type === 'fill2') {
      let all = true;
      const answers = c.answers || [];
      answers.forEach((ans, j) => {
        const el = $(`check-${i}-${j}`);
        const v = el ? el.value : '';
        const accepts = (c.accepts && c.accepts[j]) || [ans];
        const ok = accepts.some(a => normCheck(v) === normCheck(a));
        if (!ok) all = false;
        if (el) {
          el.classList.toggle('check-bad', !ok);
          el.classList.toggle('check-ok', ok);
        }
      });
      correct = all;
      if (!correct) extra = `<div class="small">参考答案：${answers.map(esc).join('；')}</div>`;
    } else if (c.type === 'fill') {
      const your = ($(`check-${i}`) || {}).value || '';
      const accepts = c.accepts || [c.answer];
      correct = accepts.some(a => normCheck(your) === normCheck(a));
      if (!correct) extra = `<div class="small">参考答案：${esc(c.answer)}</div>`;
    } else {
      const your = (document.querySelector(`input[name="check-${i}"]:checked`) || {}).value || '';
      correct = c.type === 'judge' ? your === (c.answer ? '对' : '错') : your === c.answer;
      if (!correct) extra = `<div class="small">参考答案：${esc(c.type === 'judge' ? (c.answer ? '对' : '错') : c.answer)}</div>`;
    }
    if (correct) score++;
    const box = $(`result-${i}`);
    box.className = 'check-result ' + (correct ? 'ok' : 'bad');
    box.innerHTML = (correct ? '✓ 正确' : '✗ 再想想') + extra + `<div class="small muted">${esc(c.explain)}</div>`;
  });
  $('checkScore').textContent = `即时检测：${score} / ${P.checks.length}`;
}

function renderCase() {
  $('caseBox').innerHTML = `<div class="case"><div class="case-title">${esc(P.case.title)}</div>
    <div class="case-material">${esc(P.case.material)}</div>
    <div class="case-q"><b>问题：</b>${P.case.questions.map(esc).join('；')}</div>
    <button class="reveal" id="caseBtn">先自己写，再看考点/框架</button>
    <div id="caseAnswer" class="qanswer" style="display:none">
      <div><b>涉及考点：</b>${P.case.issues.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>
      <div style="margin-top:6px"><b>答题框架：</b>${esc(P.case.framework)}</div>
      <div style="margin-top:6px"><b>参考要点：</b>${esc(P.case.reference)}</div>
    </div></div>`;
  $('caseBtn').onclick = () => { const a = $('caseAnswer'); const show = a.style.display === 'none'; a.style.display = show ? 'block' : 'none'; $('caseBtn').textContent = show ? '收起考点/框架' : '先自己写，再看考点/框架'; };
}
renderMap(); renderCards(); renderChecks(); renderCase();
$('gradeChecks').onclick = gradeChecks;
