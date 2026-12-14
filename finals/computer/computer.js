const data = window.COMPUTER_DATA;
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function renderWps() {
  $('wpsList').innerHTML = data.tasks.map((t, idx) => `
    <div class="wps-task">
      <div class="wps-head"><span class="wps-num">任务 ${idx + 1}</span><b>${esc(t.title)}</b></div>
      <div class="wps-actions">
        <a class="wps-download" href="${esc(t.file)}" download>⬇ 下载题目文件</a>
      </div>
      <ol class="req">${t.requirements.map(r => `<li>${esc(r)}</li>`).join('')}</ol>
      <details><summary>参考检查点 / 自评</summary>
        <ul>${t.checkpoints.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
        <p class="small muted">做完后再打开参考结果：<a href="${esc(t.answer)}" download>下载参考结果</a></p>
      </details>
    </div>`).join('');
}

function renderQuiz() {
  let last = null;
  try { last = JSON.parse(localStorage.getItem('computer_last') || 'null'); } catch (e) {}
  if (last) $('lastScore').textContent = `上次客观题：${last.score}/${last.total}`;

  const chapters = [...new Set(data.questions.map(q => q.chapter))];
  let html = '';
  let n = 0;
  for (const chapter of chapters) {
    html += `<div class="chapter-title">${esc(chapter)}</div>`;
    for (const q of data.questions.filter(x => x.chapter === chapter)) {
      n++;
      html += `<div class="q" data-qid="${esc(q.id || ('Q' + n))}"><div class="stem"><span class="qno">${n}.</span> ${esc(q.stem)}</div>`;
      if (q.type === 'single') {
        html += '<div class="opts">' + q.options.map((o, i) => {
          const letter = 'ABCD'[i];
          return `<label class="opt"><input type="radio" name="q${n}" value="${letter}"><span>${letter}. ${esc(o)}</span></label>`;
        }).join('') + '</div>';
      } else {
        html += '<div class="opts"><label class="opt"><input type="radio" name="q' + n + '" value="对"><span>对</span></label><label class="opt"><input type="radio" name="q' + n + '" value="错"><span>错</span></label></div>';
      }
      html += `<div class="q-answer" id="ans${n}" style="display:none"></div></div>`;
    }
  }
  $('quizBox').innerHTML = html;
  $('quizBox').querySelectorAll('.opt input').forEach(inp => {
    inp.addEventListener('change', () => {
      $('quizBox').querySelectorAll('input[name="' + inp.name + '"]').forEach(x => x.closest('.opt').classList.remove('sel'));
      inp.closest('.opt').classList.add('sel');
    });
  });
  window.__quizChapters = chapters;
}

function submitQuiz() {
  const inputs = $('quizBox').querySelectorAll('.q');
  let score = 0, total = 0, unanswered = 0;
  const details = [];
  let n = 0;
  for (const q of data.questions) {
    n++; total++;
    const checked = $('quizBox').querySelector(`input[name="q${n}"]:checked`);
    const your = checked ? checked.value : '';
    if (!your) unanswered++;
    let correct = false;
    if (q.type === 'single') correct = your === q.answer;
    else correct = (your === (q.answer ? '对' : '错'));
    if (correct) score++;
    const answerText = q.type === 'single' ? q.answer : (q.answer ? '对' : '错');
    details.push({ n, q, your, answer: answerText, correct });
    const box = $('ans' + n);
    if (box) {
      box.style.display = 'block';
      box.className = 'q-answer ' + (correct ? 'ok' : 'bad');
      box.innerHTML = (correct ? '✓ 正确' : '✗ 错误') + `，正确答案：<b>${esc(answerText)}</b>` + (q.explain ? `<div class="muted">${esc(q.explain)}</div>` : '');
    }
  }
  if (unanswered && !confirm(`还有 ${unanswered} 题未作答，仍然交卷？`)) return;
  const result = { score, total, date: new Date().toISOString() };
  localStorage.setItem('computer_last', JSON.stringify(result));
  $('lastScore').textContent = `本次客观题：${score}/${total}`;
  $('resultBox').innerHTML = `<div class="result"><b>客观题得分：${score} / ${total}</b><div class="small muted">错题已标红；操作题仍需在 WPS 中完成。</div></div>`;
  $('resultBox').scrollIntoView({behavior: 'smooth', block: 'center'});
}

renderWps();
renderQuiz();
$('submitQuiz').onclick = submitQuiz;
