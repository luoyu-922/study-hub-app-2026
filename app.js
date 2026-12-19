const PAGE = window.__PAGE__ || '';
const DATA = window.__DATA__ || {};
const $ = id => document.getElementById(id);
const SB_URL = "https://thtdzlvjgrhpzomyktlr.supabase.co";
const SB_KEY = "sb_publishable_SR2kVXH0peBVONqTelCV-w_YFdnBXG2";
const SB_HEADERS = {'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY, 'Content-Type': 'application/json'};
const ANSWER_KEYS = window.__KEYS__ || {"english": {"EN-01": {"quiz": ["B", "A", "B", "C", "C", "D", "A", "D", "B", "A"], "reading": ["C", "D", "A"], "quiz_explain": ["abandon = 放弃、抛弃；abandon a plan 放弃计划。", "adequate = 充足的、适当的；adequate preparation 充分的准备。", "ambiguous = 模糊的、有歧义的；an ambiguous answer 模棱两可的回答。", "comply = 遵守、服从；comply with regulations 遵守规定。", "deteriorate = 恶化、变坏；situation deteriorates 形势恶化。", "feasible = 可行的；a feasible solution 可行的方案。", "inhibit = 抑制、阻碍；inhibit growth 抑制增长。", "legitimate = 合法的、正当的；legitimate interest 正当利益。", "preliminary = 初步的、预备的；preliminary findings 初步结论。", "vulnerable = 脆弱的、易受伤害的；vulnerable groups 弱势群体。"], "reading_explain": ["全文围绕数据隐私的重要性、企业收集数据与各国立法监管展开，故选 C。", "原文为 “require organizations to tell users what data they collect and how it will be used”，故选 D。", "原文建议 “read privacy notices carefully and ... think twice before sharing sensitive details”，故选 A。"]}, "EN-02": {"quiz": ["A", "B", "C", "A", "B", "B", "A", "A", "B", "A"], "reading": ["B", "A", "B"], "quiz_explain": ["account for = 解释原因；占（比例）。", "be attributed to = 被归因于……。", "give rise to = 引起、导致。", "play a vital role in = 在……中起关键作用。", "in terms of = 就……而言、在……方面。", "with regard to = 关于、至于。", "be likely to = 可能做某事。", "tend to = 倾向于、往往会。", "result in = 导致（结果）；result from = 由……引起。", "contribute to = 有助于、促成、为……做贡献。"], "reading_explain": ["文章讨论终身学习的重要性，以及学习机会不平等的问题。", "原文明确说 people with higher incomes and better education tend to have more choices。", "原文举例：offering affordable training and placing emphasis on practical skills。"]}, "EN-03": {"quiz": ["B", "D", "B", "D", "C", "C", "B", "A", "A", "D", "B", "C", "B", "B", "C"], "reading": ["D", "D", "C", "C", "D"], "quiz_explain": ["be subject to = 受制于、须经（批准/审查等）。", "in light of = 鉴于、根据。", "give priority to = 优先考虑/处理。", "at the expense of = 以……为代价。", "be associated with = 与……相关/有联系。", "in the long run = 从长远看。", "take into account = 把……考虑进去。", "be capable of = 有能力做……。", "lay the foundation for = 为……奠定基础。", "in response to = 回应、作为对……的反应。", "in addition to = 除……之外（还），表示补充。", "on behalf of = 代表某人/某机构。", "make full use of = 充分利用。", "be engaged in = 从事、参与。", "have access to = 有机会/渠道获得、可以接触/使用。"], "reading_explain": ["文章重点讨论算法管理在职场中的隐私与问责问题，故选 C。", "文中明确列举 location、speed、keystrokes 甚至 health，故选 A。", "作者指出雇佣关系中的权力不平衡使“同意”不够充分，故选 D。", "data minimisation 指只按既定目的收集必要数据，故选 B。", "作者态度是谨慎批评：有用但需要保障措施，故选 C。"]}}, "compliance": {"CMP-02": {"answers": [false, true, true], "explain": ["错。《数据安全法》实行数据分类分级保护：重要数据目录管理、加强保护，并不存在“全部统一、不区分重要数据”的规定。", "对。这是《数据安全法》第 24 条确立的数据安全审查制度。", "对。这是《数据安全法》第 32 条对数据收集的基本要求。"]}, "CMP-03": {"answers": [false, true, false, true, false, false, false, false], "explain": ["错。《个人信息保护法》第 13 条列举了多项合法性基础，例如订立/履行合同所必需、履行法定职责或义务所必需等，并非只有同意。", "对。《个人信息保护法》第 29 条要求处理敏感个人信息取得单独同意。", "错。第 38 条规定了安全评估、个人信息保护认证、订立标准合同等多种路径，具体适用按数据出境规则确定。", "对。PIPL 第 6 条确立目的明确、最小必要原则。", "错。PIPL 第 29 条要求处理敏感个人信息取得单独同意。", "错。PIPL 第 55 条还涵盖自动化决策、委托/提供/公开、跨境等情形。", "错。PIPL 第 16 条有例外：处理个人信息属于提供产品/服务所必需的除外。", "错。PIPL 第 38 条规定安全评估、标准合同、认证等路径。"]}, "CMP-04": {"answers": [true, true, false], "explain": ["对。这是《个人信息保护法》第 38 条及配套规则确立的三条主要路径。", "对。向境外提供重要数据属于申报数据出境安全评估的典型情形。", "错。数据分类分级、等保、个人信息保护等义务与数据是否出境无关；且使用境外服务可能构成数据出境。"]}, "CMP-05": {"answers": [true, false, false], "explain": ["对。这是等级保护工作的五个规定动作。", "错。按现行要求，一般是第三级及以上网络每年至少测评一次；二级的要求按行业或地方监管规定执行，并非所有二级都必须每年测评。", "错。等保 2.0 在通用要求之外还有云计算、移动互联、物联网、工业控制、大数据等扩展要求。"]}, "CMP-06": {"answers": [true, false, true], "explain": ["对。PDCA 是 ISO 管理体系标准的通用方法论。", "错。ISO/IEC 27701 是隐私信息管理（PIMS）扩展标准，建立在 27001/27002 基础上。", "对。这三项是建立 ISMS 的核心工作。"]}, "CMP-07": {"answers": [false, true, false], "explain": ["错。按《生成式人工智能服务管理暂行办法》，具有舆论属性或社会动员能力的生成式 AI 服务才需开展安全评估并履行算法备案，并非所有提供者。", "对。《互联网信息服务深度合成管理规定》要求对深度合成内容进行标识。", "错。《人工智能生成合成内容标识办法》（2025-09-01 施行）要求对 AI 生成合成内容按规定添加标识。"]}, "CMP-08": {"answers": [true, true, false], "explain": ["对。2012 年刑事诉讼法修改后，电子数据被明确列为法定证据种类。", "对。这是电子数据取证规定中的基本要求。", "错。明知他人利用信息网络实施犯罪，为其犯罪提供互联网接入、服务器托管、支付结算等帮助，情节严重的即可构成帮助信息网络犯罪活动罪，不以直接实施诈骗为要件。"]}}};
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function norm(s){ return String(s == null ? '' : s).trim().toUpperCase(); }
function grade(type, itemId, answers){
  const key = (ANSWER_KEYS[type] || {})[itemId];
  if(!key) return null;
  let expected, explains;
  if(type === 'english'){ expected = (key.quiz || []).concat(key.reading || []); explains = (key.quiz_explain || []).concat(key.reading_explain || []); }
  else { expected = key.answers || []; explains = key.explain || []; }
  let score = 0; const details = [];
  for(let i=0;i<expected.length;i++){
    let yours, ok;
    if(type === 'english'){ yours = norm(answers[i]); ok = yours === norm(expected[i]); }
    else {
      const v = String(answers[i] == null ? '' : answers[i]).trim().toUpperCase();
      yours = ['对','正确','TRUE','1','YES','是'].includes(v) ? true : (['错','错误','FALSE','0','NO','否'].includes(v) ? false : null);
      ok = yours === expected[i];
    }
    if(ok) score++;
    details.push({your: type === 'english' ? yours : (yours === true ? '对' : yours === false ? '错' : ''), answer: type === 'english' ? expected[i] : (expected[i] ? '对' : '错'), correct: ok, explain: explains[i] || ''});
  }
  return {score, total: expected.length, details};
}
async function api(path, opts){
  opts = opts || {};
  await window.studyAuth.ready();
  if(path === '/api/records'){
    const r = await window.studyAuth.authFetch(SB_URL + '/rest/v1/submissions?select=id,type,item_id,score,total,created_at&order=created_at.desc&limit=100');
    const j = await r.json();
    if(!r.ok) throw new Error(j.message || ('读取失败 ' + r.status));
    return {records: Array.isArray(j) ? j : []};
  }
  if(path === '/api/submit'){
    const body = JSON.parse(opts.body || '{}');
    const result = grade(body.type, body.item_id, body.answers || []);
    if(!result) throw new Error('找不到对应题目');
    const created = new Date().toISOString();
    const r = await window.studyAuth.authFetch(SB_URL + '/rest/v1/submissions', {
      method: 'POST',
      headers: {'Content-Type': 'application/json', 'Prefer': 'return=representation'},
      body: JSON.stringify({type: body.type, item_id: body.item_id, answers: body.answers || [], score: result.score, total: result.total, created_at: created})
    });
    const j = await r.json();
    if(!r.ok) throw new Error(j.message || ('提交失败 ' + r.status));
    return {ok: true, score: result.score, total: result.total, details: result.details, created_at: created};
  }
  throw new Error('未知接口：' + path);
}
function resultHTML(j){
  const rows = (j.details || []).map((d, i) =>
    '<div class="small" style="padding:5px 0;border-bottom:1px dashed #eef2f7">'
    + (d.correct ? '✓' : '✗') + ' 第' + (i+1) + '题：你的 ' + esc(d.your) + '，正确 ' + esc(d.answer)
    + (d.explain ? '<div class="muted">' + esc(d.explain) + '</div>' : '') + '</div>').join('');
  return '<div class="result"><b>得分：' + j.score + ' / ' + j.total + '</b><div class="small" style="margin-top:4px">已提交，记录已保存到云端。</div>' + rows + '</div>';
}
function bindOpts(){
  document.querySelectorAll('.opt input').forEach(inp => {
    inp.addEventListener('change', () => {
      document.querySelectorAll('input[name="' + inp.name + '"]').forEach(x => x.closest('.opt').classList.remove('sel'));
      inp.closest('.opt').classList.add('sel');
    });
  });
}
function renderEnglish(){
  const list = DATA.english || [];
  if(!list.length){ $('app').innerHTML = '<div class="card">暂无英语批次</div>'; return; }
  let current = list.find(x => x.id === DATA.default_id) || list[0];
  function draw(){
    const q = current.quiz || [];
    const r = current.reading || {questions:[]};
    let html = '<div class="tabs">' + list.map(b => '<button data-id="' + esc(b.id) + '" class="' + (b.id===current.id?'active':'') + '">' + esc(b.id) + '</button>').join('') + '</div>';
    html += '<div class="card"><h2>' + esc(current.id) + ' · ' + esc(current.title) + '</h2><div class="muted">' + esc(current.focus) + '</div>';
    if(current.phrases && current.phrases.length){
      html += '<details class="phrase-box"><summary>本周短语（' + current.phrases.length + ' 个，点击展开）</summary>' + current.phrases.map(p => '<div class="phrase"><b>' + esc(p.phrase) + '</b><span>' + esc(p.meaning) + '</span></div>').join('') + '</details>';
    } else {
      html += '<details class="phrase-box"><summary>本周词表（' + (current.wordlist || []).length + ' 个，点击展开）</summary>' + (current.wordlist || []).map(p => '<div class="phrase"><b>' + esc(p.word) + '</b><span>' + esc(p.pos || '') + ' ' + esc(p.meaning) + '</span></div>').join('') + '</details>';
    }
    html += '<h3>一、' + (current.phrases && current.phrases.length ? '短语' : '词汇') + '选择题</h3>';
    q.forEach((item, i) => {
      html += '<div class="q"><div class="stem"><b>' + (i+1) + '.</b> ' + esc(item.label) + '</div><div class="opts">'
        + item.options.map((o, j) => '<label class="opt"><input type="radio" name="e' + i + '" value="' + 'ABCD'[j] + '"><span>' + 'ABCD'[j] + '. ' + esc(o) + '</span></label>').join('')
        + '</div></div>';
    });
    html += '<h3>二、阅读短文</h3><div class="passage">' + esc(r.passage || '') + '</div><h3>三、阅读题</h3>';
    (r.questions || []).forEach((item, i) => {
      html += '<div class="q"><div class="stem"><b>R' + (i+1) + '.</b> ' + esc(item.q) + '</div><div class="opts">'
        + item.options.map((o, j) => '<label class="opt"><input type="radio" name="r' + i + '" value="' + 'ABCD'[j] + '"><span>' + 'ABCD'[j] + '. ' + esc(o) + '</span></label>').join('')
        + '</div></div>';
    });
    html += '<button class="btn" id="submit">提交英语小测</button><div id="out"></div></div>';
    $('app').innerHTML = html;
    document.querySelectorAll('.tabs button').forEach(btn => btn.onclick = () => { current = list.find(b => b.id === btn.dataset.id); draw(); });
    bindOpts();
    $('submit').onclick = async () => {
      const answers = [];
      for(let i=0;i<q.length;i++){ const v = document.querySelector('input[name="e'+i+'"]:checked'); if(!v) return alert('还有选择题没做'); answers.push(v.value); }
      for(let i=0;i<(r.questions||[]).length;i++){ const v = document.querySelector('input[name="r'+i+'"]:checked'); if(!v) return alert('还有阅读题没做'); answers.push(v.value); }
      try {
        const j = await api('/api/submit', {method:'POST', body: JSON.stringify({type:'english', item_id: current.id, answers: answers})});
        $('out').innerHTML = resultHTML(j);
      } catch(e){ $('out').innerHTML = '<div class="err">' + esc(e.message) + '</div>'; }
    };
  }
  draw();
}
function renderCompliance(){
  const list = DATA.compliance || [];
  if(!list.length){ $('app').innerHTML = '<div class="card">暂无合规模块</div>'; return; }
  let current = list.find(x => x.id === DATA.default_id) || list[0];
  function draw(){
    let html = '<div class="tabs">' + list.map(m => '<button data-id="' + esc(m.id) + '" class="' + (m.id===current.id?'active':'') + '">' + esc(m.id) + '</button>').join('') + '</div>';
    html += '<div class="card"><h2>' + esc(current.id) + ' · ' + esc(current.title) + '</h2><div class="muted">依据：' + esc(current.law) + '</div>';
    html += '<h3>阅读要点</h3>' + (current.points || []).map((p, i) => '<div class="small" style="padding:4px 0">' + (i+1) + '. ' + esc(p) + '</div>').join('');
    html += '<h3>判断题</h3>';
    (current.questions || []).forEach((item, i) => {
      html += '<div class="q"><div class="stem"><b>' + (i+1) + '.</b> ' + esc(item.q) + '</div><div class="opts">'
        + '<label class="opt"><input type="radio" name="c' + i + '" value="对"><span>对</span></label>'
        + '<label class="opt"><input type="radio" name="c' + i + '" value="错"><span>错</span></label>'
        + '</div></div>';
    });
    html += '<button class="btn" id="submit">提交合规打卡</button><div id="out"></div></div>';
    $('app').innerHTML = html;
    document.querySelectorAll('.tabs button').forEach(btn => btn.onclick = () => { current = list.find(m => m.id === btn.dataset.id); draw(); });
    bindOpts();
    $('submit').onclick = async () => {
      const answers = [];
      for(let i=0;i<(current.questions||[]).length;i++){ const v = document.querySelector('input[name="c'+i+'"]:checked'); if(!v) return alert('还有判断题没做'); answers.push(v.value); }
      try {
        const j = await api('/api/submit', {method:'POST', body: JSON.stringify({type:'compliance', item_id: current.id, answers: answers})});
        $('out').innerHTML = resultHTML(j);
      } catch(e){ $('out').innerHTML = '<div class="err">' + esc(e.message) + '</div>'; }
    };
  }
  draw();
}
async function renderRecords(){
  const app = $('app');
  app.innerHTML = '<div class="card"><h2>提交记录</h2><div class="muted">需要访问码；显示最近 100 条。</div><div id="out"></div></div>';
  try {
    const j = await api('/api/records');
    const rows = (j.records || []).map(x => '<tr><td>' + esc(x.created_at) + '</td><td>' + esc(x.type === 'english' ? '英语' : '合规') + '</td><td>' + esc(x.item_id) + '</td><td>' + esc(x.score) + '/' + esc(x.total) + '</td></tr>').join('');
    $('out').innerHTML = '<table><thead><tr><th>时间</th><th>类型</th><th>项目</th><th>得分</th></tr></thead><tbody>' + rows + '</tbody></table>';
  } catch(e){ $('out').innerHTML = '<div class="err">' + esc(e.message) + '</div>'; }
}
if(PAGE === 'english') renderEnglish();
else if(PAGE === 'compliance') renderCompliance();
else if(PAGE === 'records') renderRecords();
