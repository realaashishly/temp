/* VS Code Clone bootstrap */
document.addEventListener('DOMContentLoaded', () => {
  const App = window.VSCodeClone;
  if (!App) return;

  if (App.Explorer) App.Explorer.init();
  if (App.Editor) App.Editor.init();
  if (App.Terminal) App.Terminal.init();
  if (App.Interactions) App.Interactions.init();
  if (App.Interactions && App.Interactions.setView) App.Interactions.setView('explorer');
  if (App.Editor) App.Editor.pushHistory({ path: 'c-practical/half-diamond.c' });

  // Search view wiring
  const searchInput = document.getElementById('search-input');
  const replaceInput = document.getElementById('replace-input');
  const resultsList = document.getElementById('search-results-list');
  const resultsCount = document.getElementById('search-results-count');
  let searchTimer = null;

  const doSearch = () => {
    if (!searchInput || !resultsList || !resultsCount) return;
    const q = searchInput.value.trim();
    if (!q) {
      resultsList.innerHTML = '';
      resultsCount.textContent = 'Type to search across c-practical';
      return;
    }
    const files = App.Explorer ? App.Explorer.flattenFiles() : [];
    const ql = q.toLowerCase();
    const hits = [];
    files.forEach(f => {
      const content = App.Explorer.getContent(f.path);
      content.split('\n').forEach((lineText, i) => {
        if (lineText.toLowerCase().includes(ql)) hits.push({ path: f.path, name: f.name, line: i + 1, text: lineText.trim() });
      });
    });
    resultsCount.textContent = hits.length ? (hits.length + ' result(s) in ' + new Set(hits.map(h => h.path)).size + ' file(s)') : 'No results found';
    resultsList.innerHTML = hits.map(h => {
      const idx = h.text.toLowerCase().indexOf(ql);
      const esc = h.text.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      const marked = idx >= 0
        ? esc.slice(0, idx) + '<span class="search-match-highlight">' + esc.slice(idx, idx + q.length) + '</span>' + esc.slice(idx + q.length)
        : esc;
      return '<div class="search-result-item" data-path="' + h.path + '" data-line="' + h.line + '"><strong>' + escapeAttr(h.name) + ':' + h.line + '</strong> ' + marked + '</div>';
    }).join('');
    resultsList.querySelectorAll('.search-result-item').forEach(el => {
      el.addEventListener('click', () => {
        if (App.Editor) {
          App.Editor.openFile(el.dataset.path);
          App.Editor.goToLine(parseInt(el.dataset.line, 10), 1);
        }
      });
    });
  };

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(doSearch, 200);
    });
  }
  if (replaceInput) {
    replaceInput.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const q = searchInput ? searchInput.value : '';
      const r = replaceInput.value;
      if (!q) return;
      let total = 0;
      const files = App.Explorer ? App.Explorer.flattenFiles() : [];
      files.forEach(f => {
        let content = App.Explorer.getContent(f.path);
        const parts = content.split(q);
        if (parts.length > 1) {
          total += parts.length - 1;
          content = parts.join(r);
          if (App.Editor && App.Editor.mode === 'monaco' && App.Editor.models.has(f.path)) {
            App.Editor.models.get(f.path).setValue(content);
          } else if (f.path === App.Editor.activePath && App.Editor.fallbackTextarea) {
            App.Editor.fallbackTextarea.value = content;
            App.Editor.fallbackContents.set(f.path, content);
          } else {
            const node = App.Explorer.findNode(f.path);
            if (node) node.content = content;
            if (App.Editor && App.Editor.fallbackContents) App.Editor.fallbackContents.set(f.path, content);
          }
        }
      });
      App.Interactions && App.Interactions.toast(total ? ('Replaced ' + total + ' occurrence(s)') : 'No occurrences found');
      doSearch();
    });
  }

  // SCM view
  const renderScm = () => {
    const list = document.getElementById('scm-changes-list');
    if (!list || !App.Explorer) return;
    const dirty = App.Explorer.flattenFiles().filter(f => App.Explorer.isDirty(f.path));
    list.innerHTML = dirty.length
      ? dirty.map(f => '<div class="scm-change-item" data-path="' + f.path + '">M&nbsp;&nbsp;' + escapeAttr(f.name) + '</div>').join('')
      : '<div class="sidebar-meta-text">No changes. Unsaved edits appear here.</div>';
    list.querySelectorAll('.scm-change-item').forEach(el => {
      el.addEventListener('click', () => App.Editor && App.Editor.openFile(el.dataset.path));
    });
  };
  const commitBtn = document.getElementById('scm-commit-btn');
  if (commitBtn) {
    commitBtn.addEventListener('click', () => {
      if (App.Editor) App.Editor.saveAll();
      const msgInput = document.getElementById('scm-commit-msg');
      const msg = msgInput && msgInput.value.trim() ? msgInput.value.trim() : 'Saved changes';
      if (App.Explorer) App.Explorer.addTimeline('workspace', msg);
      if (msgInput) msgInput.value = '';
      renderScm();
      if (App.Interactions) App.Interactions.toast('Committed: ' + msg);
    });
  }
  const scmMsg = document.getElementById('scm-commit-msg');
  if (scmMsg) {
    scmMsg.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) commitBtn && commitBtn.click();
    });
  }

  // Debug view
  const debugBtn = document.getElementById('debug-run-btn');
  if (debugBtn) debugBtn.addEventListener('click', () => App.Terminal && App.Terminal.runActive());

  // Extensions view (static marketplace simulation)
  const extensions = [
    { name: 'C/C++', publisher: 'Microsoft', desc: 'C and C++ IntelliSense, debugging, and code browsing.', installed: true },
    { name: 'Code Runner', publisher: 'Jun Han', desc: 'Run code snippets or files in many languages.', installed: false },
    { name: 'Prettier - Code formatter', publisher: 'Prettier', desc: 'Code formatter using prettier.', installed: false },
    { name: 'Error Lens', publisher: 'Alexander', desc: 'Improve highlighting of errors and warnings.', installed: false }
  ];
  const extList = document.getElementById('extensions-list');
  const renderExtensions = (filter) => {
    if (!extList) return;
    const q = (filter || '').toLowerCase();
    const shown = extensions.filter(x => !q || x.name.toLowerCase().includes(q));
    extList.innerHTML = shown.length ? shown.map((x, i) => {
      const realIdx = extensions.indexOf(x);
      return '<div class="extension-item"><div class="extension-name">' + escapeAttr(x.name) + '</div>' +
        '<div class="extension-pub">' + escapeAttr(x.publisher) + '</div>' +
        '<div style="color:#8c8c8c;font-size:11.5px;margin-bottom:6px;">' + escapeAttr(x.desc) + '</div>' +
        '<button class="vs-primary-btn" type="button" data-ext="' + realIdx + '" style="align-self:flex-start;">' + (x.installed ? 'Installed' : 'Install') + '</button></div>';
    }).join('') : '<div class="sidebar-meta-text">No extensions found.</div>';
    extList.querySelectorAll('[data-ext]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ext = extensions[parseInt(btn.dataset.ext, 10)];
        ext.installed = !ext.installed;
        renderExtensions(document.getElementById('extensions-search-input').value);
        if (App.Interactions) App.Interactions.toast(ext.name + (ext.installed ? ' installed' : ' uninstalled'));
      });
    });
  };
  renderExtensions('');
  const extSearch = document.getElementById('extensions-search-input');
  if (extSearch) extSearch.addEventListener('input', () => renderExtensions(extSearch.value));

  // Refresh SCM list whenever editor becomes dirty (polled lightly via focus)
  document.addEventListener('focusin', () => setTimeout(renderScm, 300));
  renderScm();

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function escapeAttr(s) { return escapeHtml(s); }

  window.addEventListener('resize', () => { if (App.Editor) App.Editor.layout(); });
});
