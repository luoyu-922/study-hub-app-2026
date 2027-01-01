(function () {
  'use strict';

  const script = document.currentScript;
  const subjectId = script.dataset.subject;
  const dataUrl = script.dataset.data;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let subject = null;
  let modules = [];
  let activeId = '';

  function getModule(id) {
    return modules.find(m => m.id === id);
  }

  function idFromHash() {
    return decodeURIComponent((location.hash || '').replace(/^#/, ''));
  }

  function writeHash(id) {
    try { history.replaceState(null, '', '#' + id); } catch (e) { location.hash = id; }
  }

  function renderHero() {
    document.title = subject.label + ' · 考研大纲';
    $('heroTitle').textContent = subject.icon + ' ' + subject.label;
    $('heroSub').textContent = subject.exam + ' · ' + subject.reference + ' · 目标 ' + subject.target;
    const stats = [
      subject.total + ' 分',
      subject.minutes + ' 分钟',
      modules.length + ' 个模块',
      '目标 ' + subject.target
    ];
    $('heroStats').innerHTML = stats.map(x => '<span>' + esc(x) + '</span>').join('');
  }

  function renderStructure() {
    $('structureTitle').textContent = subject.structureTitle || '试卷结构';
    $('structureGrid').innerHTML = (subject.structure || []).map(s =>
      '<div class="struct-card"><div class="struct-name">' + esc(s.name) + '</div>' +
      '<div class="struct-score">' + esc(s.scoreText) + '</div>' +
      '<div class="struct-note">' + esc(s.note) + '</div></div>'
    ).join('');
    $('structureNote').textContent = subject.structureNote || '';
  }

  function renderProgress() {
    $('progressBox').innerHTML = (subject.progress || []).map(x => '<li>' + esc(x) + '</li>').join('');
  }

  function renderNav() {
    $('moduleNav').innerHTML = modules.map(m =>
      '<button type="button" class="mod-chip' + (m.id === activeId ? ' active' : '') + '" data-module="' + esc(m.id) +
      '" aria-pressed="' + (m.id === activeId ? 'true' : 'false') + '">' + esc(m.label) + '</button>'
    ).join('');
  }

  function renderModule() {
    const m = getModule(activeId);
    if (!m) return;
    const idx = modules.findIndex(x => x.id === m.id);
    const html = '<div class="card module-head">' +
      '<div class="module-kicker">' + esc(subject.label) + ' 大纲 · 第 ' + (idx + 1) + ' / ' + modules.length + ' 个模块</div>' +
      '<div class="module-title-row"><h2 class="module-title">' + esc(m.title) + '</h2>' +
      '<span class="module-status">' + esc(m.status) + '</span></div>' +
      '<div class="module-summary">' + esc(m.summary) + '</div></div>' +
      '<div class="card"><h2>大纲考点 <span class="count">' + m.core.length + '</span></h2>' +
      '<ol class="kp-list">' + m.core.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol></div>' +
      '<div class="card"><h2>考法 / 题型</h2><ul class="exam-list">' + m.exam.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' +
      '<div class="card"><h2>当前阶段 / 下一步</h2><ul class="plan-list">' + m.plan.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' +
      '<div class="card nav-card"><div class="navrow">' +
      '<button type="button" class="nav-btn secondary" data-action="prev"' + (idx === 0 ? ' disabled' : '') + '>← 上一模块</button>' +
      '<button type="button" class="nav-btn" data-action="next"' + (idx === modules.length - 1 ? ' disabled' : '') + '>下一模块 →</button>' +
      '</div><div class="nav-foot small muted">' + (idx + 1) + ' / ' + modules.length + ' · 考研大纲</div></div>';
    $('moduleView').innerHTML = html;
  }

  function goTo(id, opts) {
    if (!getModule(id)) return;
    activeId = id;
    writeHash(id);
    renderNav();
    renderModule();
    if (opts && opts.scroll) {
      const el = $('moduleView');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function bindEvents() {
    $('moduleNav').addEventListener('click', e => {
      const btn = e.target.closest('[data-module]');
      if (!btn) return;
      goTo(btn.dataset.module, { scroll: true });
    });
    $('moduleView').addEventListener('click', e => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const idx = modules.findIndex(x => x.id === activeId);
      const target = modules[idx + (btn.dataset.action === 'next' ? 1 : -1)];
      if (target) goTo(target.id, { scroll: true });
    });
    window.addEventListener('hashchange', () => {
      const id = idFromHash();
      if (getModule(id) && id !== activeId) {
        activeId = id;
        renderNav();
        renderModule();
      }
    });
  }

  function renderFooter() {
    if (subject.practiceLabel && subject.practiceHref) {
      const link = $('practiceLink');
      link.textContent = subject.practiceLabel;
      link.href = subject.practiceHref;
    } else {
      const link = $('practiceLink');
      link.textContent = '返回考研主线';
      link.href = '../../index.html';
      link.style.display = 'none';
      const sep = $('practiceSep');
      if (sep) sep.style.display = 'none';
    }
    document.querySelectorAll('#outlineNav a[data-outline]').forEach(a => {
      if (a.dataset.outline === subjectId) a.classList.add('current');
    });
  }

  function showError() {
    $('moduleView').innerHTML = '<div class="card"><h2>大纲加载失败</h2>' +
      '<p class="small muted">可能是网络或缓存问题，请重试。</p>' +
      '<button type="button" class="btn" id="retryLoad">重新加载</button></div>';
    const btn = $('retryLoad');
    if (btn) btn.addEventListener('click', () => location.reload());
  }

  async function init() {
    let data;
    try {
      const res = await fetch(dataUrl + '?v=20270101', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      data = await res.json();
    } catch (e) {
      showError();
      return;
    }
    subject = data.subjects && data.subjects[subjectId];
    if (!subject) {
      showError();
      return;
    }
    modules = subject.modules || [];
    if (!modules.length) {
      showError();
      return;
    }
    const hashId = idFromHash();
    activeId = getModule(hashId) ? hashId : modules[0].id;
    writeHash(activeId);
    renderHero();
    renderStructure();
    renderProgress();
    renderNav();
    renderModule();
    renderFooter();
    bindEvents();
    const noteEl = $('referenceNote');
    if (noteEl) noteEl.textContent = data.referenceNote || '';
  }

  init();
})();
