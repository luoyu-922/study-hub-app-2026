const X = window.XIGAI_DATA;
const chapter = X.chapters[0];
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function renderMap() {
  $('mapBox').innerHTML = chapter.map.map((x, i) => `<div class="map-item"><span class="map-num">${i+1}</span>${esc(x)}</div>`).join('');
}

function renderSections() {
  $('learnBox').innerHTML = chapter.sections.map((s, i) => `
    <div class="learn-section">
      <div class="learn-title">${esc(s.title)}</div>
      <div class="learn-body">${esc(s.body)}</div>
      <div class="learn-points">${s.points.map(p => `<span class="tag">${esc(p)}</span>`).join('')}</div>
    </div>`).join('');
}

function renderChecks() {
  $('checkBox').innerHTML = chapter.checks.map((c, i) => {
    let input = '';
    if (c.type === 'fill') input = `<input class="check-input" id="check-${i}" placeholder="填写答案">`;
    else if (c.type === 'judge') input = `<div class="opts"><label class="opt"><input type="radio" name="check-${i}" value="对"><span>对</span></label><label class="opt"><input type="radio" name="check-${i}" value="错"><span>错</span></label></div>`;
    else input = `<div class="opts">${c.options.map((o, j) => `<label class="opt"><input type="radio" name="check-${i}" value="${'ABCD'[j]}"><span>${'ABCD'[j]}. ${esc(o)}</span></label>`).join('')}</div>`;
    return `<div class="check"><div class="check-q"><b>${i+1}.</b> ${esc(c.q)}</div>${input}<div class="check-result" id="result-${i}"></div></div>`;
  }).join('');
}

function gradeChecks() {
  let score = 0;
  chapter.checks.forEach((c, i) => {
    let your = '';
    if (c.type === 'fill') your = ($(`check-${i}`).value || '').trim();
    else {
      const sel = document.querySelector(`input[name="check-${i}"]:checked`);
      your = sel ? sel.value : '';
    }
    const correct = c.type === 'fill'
      ? your.replace(/\s/g, '') === String(c.answer).replace(/\s/g, '')
      : c.type === 'judge'
        ? (your === (c.answer ? '对' : '错'))
        : your === c.answer;
    if (correct) score++;
    const box = $(`result-${i}`);
    box.className = 'check-result ' + (correct ? 'ok' : 'bad');
    box.innerHTML = (correct ? '✓ 正确' : '✗ 再想想') + (correct ? '' : `<div class="small">参考答案：${esc(c.type === 'judge' ? (c.answer ? '对' : '错') : c.answer)}</div>`) + `<div class="small muted">${esc(c.explain)}</div>`;
  });
  $('checkScore').textContent = `即时检测：${score} / ${chapter.checks.length}`;
  localStorage.setItem('xigai_intro_check', String(score));
}

function showExample() {
  const box = $('exampleAnswer');
  const show = box.style.display === 'none';
  box.style.display = show ? 'block' : 'none';
  $('exampleBtn').textContent = show ? '收起答题思路' : '显示答题思路';
}

renderMap();
renderSections();
renderChecks();
$('exampleQ').textContent = chapter.example.prompt;
$('gradeChecks').onclick = gradeChecks;
$('exampleBtn').onclick = showExample;
$('exampleAnswer').innerHTML = `<div><b>答题步骤：</b><ol>${chapter.example.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div><div style="margin-top:6px"><b>参考框架：</b>${esc(chapter.example.answer)}</div><div class="small muted" style="margin-top:6px">先自己按“是什么—为什么—怎么做—结论”写一遍，再展开。</div>`;
