(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let data = null;
  let chapters = [];
  let activeId = '';

  function getChapter(id) {
    return chapters.find(c => c.id === id);
  }

  function idFromHash() {
    return decodeURIComponent((location.hash || '').replace(/^#/, ''));
  }

  function writeHash(id) {
    try { history.replaceState(null, '', '#' + id); } catch (e) { location.hash = id; }
  }

  function renderHero() {
    const built = data.subjects.filter(s => s.status === '已建').length;
    const stats = [
      data.total + ' 分',
      data.minutes + ' 分钟',
      '习概 ' + data.module.score + ' 分',
      '已建 ' + built + ' / ' + data.subjects.length + ' 科'
    ];
    $('heroStats').innerHTML = stats.map(x => '<span>' + esc(x) + '</span>').join('');
  }

  function renderSubjects() {
    $('subjectGrid').innerHTML = data.subjects.map(s =>
      '<div class="subject-card' + (s.status === '已建' ? ' built' : '') + '">' +
      '<div class="subject-head"><b>' + esc(s.short) + '</b>' +
      '<span class="status ' + (s.status === '已建' ? 'built' : 'todo') + '">' + esc(s.status) + '</span>' +
      '<span class="score">' + esc(s.score) + ' 分</span></div>' +
      '<div class="subject-name">' + esc(s.name) + '</div>' +
      '<div class="subject-scope">' + esc(s.scope) + '</div></div>'
    ).join('');
  }

  function renderNotes() {
    $('notesBox').innerHTML = (data.notes || []).map(n => '<li>' + esc(n) + '</li>').join('');
  }

  function renderNav() {
    $('chapterNav').innerHTML = chapters.map(c =>
      '<button type="button" class="chap-chip' + (c.id === activeId ? ' active' : '') + '" data-chapter="' + esc(c.id) +
      '" aria-pressed="' + (c.id === activeId ? 'true' : 'false') + '"><span class="c-label">' + esc(c.label) + '</span></button>'
    ).join('');
  }

  function renderChapter() {
    const ch = getChapter(activeId);
    if (!ch) return;
    const idx = chapters.findIndex(c => c.id === ch.id);
    const html = '<div class="card chapter-head">' +
      '<div class="chapter-kicker">习概模块 · 第 ' + (idx + 1) + ' / ' + chapters.length + ' 部分 · 考研政治 22 分</div>' +
      '<h2 class="chapter-title">' + esc(ch.title) + '</h2>' +
      '<div class="chapter-tags"><span class="tag">考研知识点</span><span class="tag">选择题</span><span class="tag">分析题</span></div>' +
      '</div>' +
      '<div class="card"><h2>高频考点 <span class="count">' + ch.core.length + '</span></h2>' +
      '<ol class="kp-list">' + ch.core.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol></div>' +
      '<div class="card"><h2>选择题易错</h2><ul class="trap-list">' +
      ch.traps.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' +
      '<div class="card"><h2>分析题方向 <span class="count">' + ch.analysis.length + '</span></h2>' +
      '<ul class="analysis-list">' + ch.analysis.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' +
      '<div class="card nav-card"><div class="navrow">' +
      '<button type="button" class="nav-btn secondary" data-action="prev"' + (idx === 0 ? ' disabled' : '') + '>← 上一部分</button>' +
      '<button type="button" class="nav-btn" data-action="next"' + (idx === chapters.length - 1 ? ' disabled' : '') + '>下一部分 →</button>' +
      '</div><div class="nav-foot small muted">' + (idx + 1) + ' / ' + chapters.length + ' · 仅考研知识点</div></div>';
    $('chapterView').innerHTML = html;
  }

  function goTo(id, opts) {
    if (!getChapter(id)) return;
    activeId = id;
    writeHash(id);
    renderNav();
    renderChapter();
    if (opts && opts.scroll) {
      const el = $('chapterView');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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
      if (action === 'prev' || action === 'next') {
        const idx = chapters.findIndex(c => c.id === activeId);
        const target = chapters[idx + (action === 'next' ? 1 : -1)];
        if (target) goTo(target.id, { scroll: true });
      }
    });

    window.addEventListener('hashchange', () => {
      const id = idFromHash();
      if (getChapter(id) && id !== activeId) {
        activeId = id;
        renderNav();
        renderChapter();
      }
    });
  }

  function showError() {
    $('chapterView').innerHTML = '<div class="card"><h2>政治内容加载失败</h2>' +
      '<p class="small muted">可能是网络或缓存问题，请重试。</p>' +
      '<button type="button" class="btn" id="retryLoad">重新加载</button></div>';
    const btn = $('retryLoad');
    if (btn) btn.addEventListener('click', () => location.reload());
  }

  async function init() {
    try {
      const res = await fetch('politics-data.json?v=20270101', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      data = await res.json();
    } catch (e) {
      showError();
      return;
    }
    chapters = (data.module && data.module.chapters) || [];
    if (!chapters.length) {
      showError();
      return;
    }
    const hashId = idFromHash();
    activeId = getChapter(hashId) ? hashId : chapters[0].id;
    writeHash(activeId);
    renderHero();
    renderSubjects();
    renderNotes();
    renderNav();
    renderChapter();
    bindEvents();
  }

  init();
})();
