(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const DONE_KEY = 'xigai_review_done_v1';
  const ACTIVE_KEY = 'xigai_review_active_v1';

  let data = null;
  let chapters = [];
  let activeId = '';
  let onlyStar = false;
  let done = new Set();

  function loadDone() {
    try {
      const arr = JSON.parse(localStorage.getItem(DONE_KEY) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveDone() {
    try { localStorage.setItem(DONE_KEY, JSON.stringify([...done])); } catch (e) {}
  }

  function getChapter(id) {
    return chapters.find(c => c.id === id);
  }

  function starCount(ch) {
    return ch.frameworks.filter(f => f.star).length;
  }

  function badgeClass(badge) {
    if (badge.indexOf('双保险') >= 0) return 'double';
    if (badge.indexOf('星号') >= 0) return 'star';
    return 'text';
  }

  function idFromHash() {
    return decodeURIComponent((location.hash || '').replace(/^#/, ''));
  }

  function writeHash(id) {
    try { history.replaceState(null, '', '#' + id); } catch (e) { location.hash = id; }
  }

  function persistActive(id) {
    try { localStorage.setItem(ACTIVE_KEY, id); } catch (e) {}
  }

  function renderHero() {
    const totalFw = chapters.reduce((n, c) => n + c.frameworks.length, 0);
    const totalStars = chapters.reduce((n, c) => n + starCount(c), 0);
    const totalTerms = chapters.reduce((n, c) => n + c.terms.length, 0);
    $('heroStats').innerHTML = [
      chapters.length + ' 个重点章',
      totalStars + ' 道 ★ 题',
      totalFw + ' 个答题框架',
      totalTerms + ' 个名词解释'
    ].map(x => '<span>' + esc(x) + '</span>').join('');
  }

  function renderNav() {
    $('chapterNav').innerHTML = chapters.map(c => {
      const n = starCount(c);
      const isDone = done.has(c.id);
      const meta = (n ? '<span class="c-star">★ ' + n + '</span>' : '<span>文字重点</span>') +
        (isDone ? '<span class="c-done">✓ 已过</span>' : '');
      return '<button type="button" class="chap-chip' + (c.id === activeId ? ' active' : '') + (isDone ? ' done' : '') +
        '" data-chapter="' + esc(c.id) + '" aria-pressed="' + (c.id === activeId ? 'true' : 'false') + '">' +
        '<span class="c-label">' + esc(c.label) + '</span>' +
        '<span class="c-meta">' + meta + '</span></button>';
    }).join('');
  }

  function renderProgress() {
    const n = done.size;
    $('progressText').textContent = n + ' / ' + chapters.length + ' 章';
    $('progressFill').style.width = (chapters.length ? Math.round(n / chapters.length * 100) : 0) + '%';
  }

  function renderNotFocus() {
    const list = data.notFocus || [];
    $('notFocus').innerHTML = list.map(x =>
      '<div class="nf-card"><div class="nf-title"><b>' + esc(x.label) + '</b> ' + esc(x.title) + '</div>' +
      '<div class="nf-note">' + esc(x.note) + '</div></div>'
    ).join('');
  }

  function renderStarIndex() {
    const box = $('starIndex');
    if (!box) return;
    box.innerHTML = chapters.map(c => {
      const items = c.frameworks.filter(f => f.star);
      if (!items.length) return '';
      return '<div class="star-group"><div class="star-group-head"><b>' + esc(c.label) + '</b><span>' + esc(c.short) + '</span></div>' +
        items.map(f =>
          '<button type="button" class="star-item" data-go="' + esc(c.id) + '">' +
          '<span class="fw-badge ' + badgeClass(f.badge) + '">' + esc(f.badge) + '</span>' +
          '<span class="star-q">' + esc(f.q) + '</span><span class="star-go">去背 →</span></button>'
        ).join('') + '</div>';
    }).join('');
  }

  function renderMustKnow(ch) {
    return '<div class="card"><div class="sec-head"><h2>重点速记 <span class="count">' + ch.mustKnow.length + '</span></h2></div>' +
      '<div class="must-grid">' + ch.mustKnow.map(x =>
        '<div class="must-card"><div class="must-label">' + esc(x.label) + '</div><div class="must-text">' + esc(x.text) + '</div></div>'
      ).join('') + '</div></div>';
  }

  function frameworkHtml(f) {
    return '<details class="fw' + (f.star ? ' is-star' : '') + '" data-fw="' + esc(f.id) + '">' +
      '<summary><span class="fw-top"><span class="fw-badge ' + badgeClass(f.badge) + '">' + esc(f.badge) + '</span>' +
      '<span class="fw-meta">' + esc(f.origin) + '</span></span>' +
      '<span class="fw-q">' + esc(f.q) + '</span></summary>' +
      '<div class="fw-body"><div class="fw-label">答题主线（按顺序写）</div>' +
      '<ol>' + f.points.map(p => '<li>' + esc(p) + '</li>').join('') + '</ol>' +
      '<div class="source"><b>依据：</b>' + esc(f.source) + '</div>' +
      '<div class="trap"><b>易错：</b>' + esc(f.trap) + '</div></div></details>';
  }

  function renderFrameworks(ch) {
    const total = ch.frameworks.length;
    const nStar = starCount(ch);
    if (onlyStar && !nStar) onlyStar = false;
    const list = onlyStar ? ch.frameworks.filter(f => f.star) : ch.frameworks;
    const tools = [];
    if (nStar) {
      tools.push('<div class="seg">' +
        '<button type="button" data-action="filter" data-value="all" class="' + (!onlyStar ? 'on' : '') + '" aria-pressed="' + (!onlyStar ? 'true' : 'false') + '">全部 ' + total + '</button>' +
        '<button type="button" data-action="filter" data-value="star" class="' + (onlyStar ? 'on' : '') + '" aria-pressed="' + (onlyStar ? 'true' : 'false') + '">只看 ★ ' + nStar + '</button>' +
        '</div>');
    }
    tools.push('<button type="button" class="mini-btn" data-action="toggleAll">展开全部</button>');
    return '<div class="card"><div class="sec-head"><h2>答题框架 <span class="count">' + list.length + ' / ' + total + '</span></h2>' +
      '<div class="fw-tools">' + tools.join('') + '</div></div>' +
      '<p class="small muted">先遮住答案，自己按“总—分—总”说一遍；再点开核对要点和易错提醒。星号题优先。</p>' +
      '<div class="fw-list">' + list.map(frameworkHtml).join('') + '</div></div>';
  }

  function renderTerms(ch) {
    return '<div class="card"><div class="sec-head"><h2>名词解释 <span class="count">' + ch.terms.length + '</span></h2></div>' +
      '<p class="small muted">按“是什么—核心要素—地位/意义”三句话写，关键词尽量用教材和 PPT 原文。</p>' +
      '<div class="term-list">' + ch.terms.map(t =>
        '<div class="term"><div class="term-name">' + esc(t.term) + '</div><div class="term-def">' + esc(t.def) + '</div></div>'
      ).join('') + '</div></div>';
  }

  function renderChapter() {
    const ch = getChapter(activeId);
    if (!ch) return;
    const idx = chapters.findIndex(c => c.id === ch.id);
    const isDone = done.has(ch.id);
    const nStar = starCount(ch);
    const html = '<div class="card chapter-head">' +
      '<div class="chapter-kicker">重点章 ' + (idx + 1) + ' / ' + chapters.length + ' · 1/8 考试</div>' +
      '<h2 class="chapter-title">' + esc(ch.title) + '</h2>' +
      '<div class="focus-tags">' + ch.focus.map(x => '<span class="tag">' + esc(x) + '</span>').join('') + '</div>' +
      '<div class="study-tip"><b>怎么背：</b>' + esc(ch.tip) + '</div>' +
      '<div class="chapter-actions">' +
      '<button type="button" class="done-btn' + (isDone ? ' is-done' : '') + '" data-action="toggleDone">' + (isDone ? '✓ 本章已过（点击取消）' : '标记本章已过') + '</button>' +
      '<span class="small muted">星号 ' + nStar + ' 道 · 框架 ' + ch.frameworks.length + ' 个 · 名词 ' + ch.terms.length + ' 个</span>' +
      '</div>' +
      (ch.learnLink ? '<div class="learn-link"><a href="' + esc(ch.learnLink.href) + '">' + esc(ch.learnLink.label) + ' →</a></div>' : '') +
      '</div>' +
      renderMustKnow(ch) + renderFrameworks(ch) + renderTerms(ch) +
      '<div class="card nav-card"><div class="navrow">' +
      '<button type="button" class="nav-btn secondary" data-action="prev"' + (idx === 0 ? ' disabled' : '') + '>← 上一章</button>' +
      '<button type="button" class="nav-btn" data-action="next"' + (idx === chapters.length - 1 ? ' disabled' : '') + '>下一章 →</button>' +
      '</div><div class="nav-foot small muted">' + (idx + 1) + ' / ' + chapters.length + ' · 已复习 ' + done.size + ' 章</div></div>';
    $('chapterView').innerHTML = html;
  }

  function captureOpen() {
    return new Set([...document.querySelectorAll('#chapterView details.fw[open]')].map(d => d.dataset.fw));
  }

  function restoreOpen(openSet) {
    if (!openSet || !openSet.size) return;
    document.querySelectorAll('#chapterView details.fw').forEach(d => {
      if (openSet.has(d.dataset.fw)) d.open = true;
    });
  }

  function syncToggleAllLabel() {
    const btn = document.querySelector('#chapterView [data-action="toggleAll"]');
    if (!btn) return;
    const list = [...document.querySelectorAll('#chapterView details.fw')];
    btn.textContent = list.some(d => !d.open) ? '展开全部' : '收起全部';
  }

  function goTo(id, opts) {
    if (!getChapter(id)) return;
    activeId = id;
    onlyStar = false;
    persistActive(id);
    writeHash(id);
    renderNav();
    renderChapter();
    if (opts && opts.scroll) {
      const el = $('chapterView');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function toggleDone(id) {
    if (done.has(id)) done.delete(id); else done.add(id);
    saveDone();
    const openSet = captureOpen();
    renderNav();
    renderProgress();
    renderChapter();
    restoreOpen(openSet);
    syncToggleAllLabel();
  }

  function bindEvents() {
    $('chapterNav').addEventListener('click', e => {
      const btn = e.target.closest('[data-chapter]');
      if (!btn) return;
      goTo(btn.dataset.chapter, { scroll: true });
    });

    $('chapterView').addEventListener('click', e => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      if (action === 'toggleDone') {
        toggleDone(activeId);
      } else if (action === 'filter') {
        onlyStar = btn.dataset.value === 'star';
        renderChapter();
      } else if (action === 'toggleAll') {
        const list = [...document.querySelectorAll('#chapterView details.fw')];
        if (!list.length) return;
        const openAll = list.some(d => !d.open);
        list.forEach(d => { d.open = openAll; });
        btn.textContent = openAll ? '收起全部' : '展开全部';
      } else if (action === 'prev' || action === 'next') {
        const idx = chapters.findIndex(c => c.id === activeId);
        const target = chapters[idx + (action === 'next' ? 1 : -1)];
        if (target) goTo(target.id, { scroll: true });
      }
    });

    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-go]');
      if (!btn) return;
      goTo(btn.dataset.go, { scroll: true });
    });

    window.addEventListener('hashchange', () => {
      const id = idFromHash();
      if (getChapter(id) && id !== activeId) {
        activeId = id;
        onlyStar = false;
        persistActive(id);
        renderNav();
        renderChapter();
      }
    });
  }

  function showError() {
    $('chapterView').innerHTML = '<div class="card"><h2>复习主线加载失败</h2>' +
      '<p class="small muted">可能是网络或缓存问题，请重试。</p>' +
      '<button type="button" class="btn" id="retryLoad">重新加载</button></div>';
    $('notFocus').innerHTML = '';
    const btn = $('retryLoad');
    if (btn) btn.addEventListener('click', () => location.reload());
  }

  async function init() {
    try {
      const res = await fetch('review-data.json?v=20270101', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      data = await res.json();
    } catch (e) {
      showError();
      return;
    }
    chapters = data.chapters || [];
    done = loadDone();
    done = new Set([...done].filter(id => getChapter(id)));
    const hashId = idFromHash();
    let stored = '';
    try { stored = localStorage.getItem(ACTIVE_KEY) || ''; } catch (e) {}
    activeId = getChapter(hashId) ? hashId : (getChapter(stored) ? stored : (chapters[0] && chapters[0].id) || '');
    if (!activeId) {
      showError();
      return;
    }
    writeHash(activeId);
    renderHero();
    renderProgress();
    renderNav();
    renderNotFocus();
    renderStarIndex();
    renderChapter();
    bindEvents();
  }

  init();
})();
