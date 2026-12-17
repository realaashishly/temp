/* Editor: Monaco setup, custom C theme/tokenizer, tabs, breadcrumbs, linting */
(function () {
  const App = (window.VSCodeClone = window.VSCodeClone || {});

  const C_KEYWORDS = ['if', 'else', 'for', 'while', 'do', 'return', 'break', 'continue', 'switch', 'case', 'default', 'goto', 'sizeof', 'struct', 'union', 'enum', 'typedef', 'static', 'extern', 'const', 'volatile', 'register', 'signed', 'unsigned'];
  const C_TYPES = ['int', 'void', 'char', 'float', 'double', 'long', 'short', 'unsigned', 'signed', 'size_t', 'bool', '_Bool', 'uint8_t', 'uint16_t', 'uint32_t', 'int8_t', 'int16_t', 'int32_t'];

  const Editor = {
    editor: null,
    monaco: null,
    mode: 'pending', // 'monaco' | 'fallback'
    models: new Map(), // path -> monaco model
    fallbackContents: new Map(), // path -> string (fallback mode)
    openTabs: [],
    activePath: null,
    welcomeActive: false,
    welcomeOpen: true,
    history: [],
    historyIndex: -1,
    minimapEnabled: true,
    tabSize: 4,
    savedSnapshot: {},
    fallbackTextarea: null,
    fallbackGutter: null,
    readyCallbacks: [],

    init() {
      this.renderWelcome();
      this.renderTabs();
      this.updateBreadcrumb();
      if (window.require && window.monaco === undefined) {
        this.loadMonaco();
      } else if (window.monaco) {
        this.setupMonaco(window.monaco);
      } else {
        this.setupFallback();
      }
    },

    onReady(cb) {
      if (this.mode === 'monaco' && this.editor) cb();
      else if (this.mode === 'fallback') cb();
      else this.readyCallbacks.push(cb);
    },

    fireReady() {
      const cbs = this.readyCallbacks.splice(0);
      cbs.forEach(cb => { try { cb(); } catch (e) { console.error(e); } });
    },

    loadMonaco() {
      try {
        window.require.config({ paths: { vs: 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs' } });
        const timer = setTimeout(() => { if (this.mode === 'pending') this.setupFallback(); }, 12000);
        window.require(['vs/editor/editor.main'], (monaco) => {
          clearTimeout(timer);
          this.setupMonaco(monaco);
        }, () => {
          clearTimeout(timer);
          this.setupFallback();
        });
      } catch (e) {
        this.setupFallback();
      }
    },

    registerCLanguage(monaco) {
      try {
        monaco.languages.setMonarchTokensProvider('c', {
          tokenPostfix: '.c',
          keywords: C_KEYWORDS,
          typeKeywords: C_TYPES,
          tokenizer: {
            root: [
              [/^\s*#include/, { token: 'preproc', next: '@include' }],
              [/^\s*#.*$/, 'preproc'],
              [/\/\/.*$/, 'comment'],
              [/\/\*/, { token: 'comment', next: '@comment' }],
              [/"/, { token: 'string', next: '@string' }],
              [/\b\d+\.?\d*(?:[eE][+-]?\d+)?\b/, 'number'],
              [/[a-zA-Z_]\w*(?=\s*\()/, 'function'],
              [/[a-zA-Z_]\w*/, {
                cases: {
                  '@keywords': 'keyword',
                  '@typeKeywords': 'type',
                  '@default': 'identifier'
                }
              }],
              [/[+\-*/%<>=!&|^~]+/, 'operator'],
              [/[{}()[\];,.]/, 'delimiter']
            ],
            include: [
              [/<[^>]*>/, 'string.include'],
              [/"/, { token: 'string', next: '@includeString' }],
              [/$/, { token: '', next: '@pop' }]
            ],
            includeString: [
              [/[^"]+/, 'string'],
              [/"/, { token: 'string', next: '@pop' }]
            ],
            string: [
              [/[^\\"]+/, 'string'],
              [/\\./, 'string.escape'],
              [/"/, { token: 'string', next: '@pop' }],
              [/$/, { token: '', next: '@pop' }]
            ],
            comment: [
              [/\*\//, { token: 'comment', next: '@pop' }],
              [/[^*]+/, 'comment'],
              [/\*/, 'comment']
            ]
          }
        });
      } catch (e) { /* built-in C tokenizer remains */ }
    },

    defineTheme(monaco) {
      monaco.editor.defineTheme('vscode-pixel', {
        base: 'vs-dark',
        inherit: true,
        rules: [
          { token: '', foreground: 'c9d1d9' },
          { token: 'preproc', foreground: 'c586c0' },
          { token: 'keyword', foreground: 'c586c0' },
          { token: 'type', foreground: 'ff7b72' },
          { token: 'function', foreground: 'd2a8ff' },
          { token: 'identifier.function', foreground: 'd2a8ff' },
          { token: 'string', foreground: 'a5d6ff' },
          { token: 'string.include', foreground: 'a5d6ff' },
          { token: 'string.escape', foreground: 'd7ba7d' },
          { token: 'number', foreground: 'b5cea8' },
          { token: 'identifier', foreground: 'c9d1d9' },
          { token: 'comment', foreground: '6a9955' },
          { token: 'operator', foreground: 'c9d1d9' },
          { token: 'delimiter', foreground: 'c9d1d9' }
        ],
        colors: {
          'editor.background': '#121314',
          'editor.foreground': '#c9d1d9',
          'editor.lineHighlightBackground': '#242526',
          'editorLineNumber.foreground': '#768889',
          'editorLineNumber.activeForeground': '#bbbebf',
          'editorIndentGuide.background1': '#353536',
          'editorIndentGuide.activeBackground1': '#838485',
          'editorBracketPairColorization1': '#ffd700',
          'editorBracketPairColorization2': '#da70d6',
          'editorBracketPairColorization3': '#179fff',
          'editorBracketPairColorization4': '#ffd700',
          'editorBracketPairColorization5': '#da70d6',
          'editorBracketPairColorization6': '#179fff',
          'editorBracketHighlightBorder': '#2a2b2c',
          'editor.selectionBackground': '#214283',
          'editorCursor.foreground': '#c9d1d9',
          'minimap.background': '#121314',
          'scrollbarSlider.background': 'rgba(121,121,121,0.35)',
          'scrollbarSlider.hoverBackground': 'rgba(121,121,121,0.55)',
          'editorWidget.background': '#1f2021'
        }
      });
    },

    setupMonaco(monaco) {
      this.monaco = monaco;
      this.mode = 'monaco';
      this.registerCLanguage(monaco);
      this.defineTheme(monaco);

      const mount = document.getElementById('monaco-editor-mount');
      const firstPath = 'c-practical/half-diamond.c';
      const firstContent = App.Explorer ? App.Explorer.getContent(firstPath) : '';
      const model = monaco.editor.createModel(firstContent, 'c');
      this.models.set(firstPath, model);
      this.editor = monaco.editor.create(mount, {
        model,
        theme: 'vscode-pixel',
        fontFamily: "Consolas, 'Cascadia Mono', 'JetBrains Mono', monospace",
        fontSize: 14,
        lineHeight: 22,
        minimap: { enabled: this.minimapEnabled, renderCharacters: true, maxColumn: 90, showSlider: 'always' },
        folding: true,
        bracketPairColorization: { enabled: true },
        guides: { bracketPairs: true, indentation: true },
        automaticLayout: true,
        scrollBeyondLastLine: false,
        renderWhitespace: 'none',
        cursorBlinking: 'solid',
        padding: { top: 6 },
        scrollbar: { verticalScrollbarSize: 14, horizontalScrollbarSize: 14 }
      });

      this.editor.onDidChangeCursorPosition((e) => {
        this.updateStatusCursor(e.position.lineNumber, e.position.column);
        this.updateBreadcrumb();
      });
      this.editor.onDidChangeModelContent(() => {
        this.refreshDirtyState();
        this.debouncedLint();
      });

      // Basic C completions
      try {
        monaco.languages.registerCompletionItemProvider('c', {
          provideCompletionItems: () => {
            const suggestions = [
              { label: 'printf', kind: monaco.languages.CompletionItemKind.Function, insertText: 'printf("$0");' },
              { label: 'scanf', kind: monaco.languages.CompletionItemKind.Function, insertText: 'scanf("$0");' },
              { label: 'main', kind: monaco.languages.CompletionItemKind.Function, insertText: 'int main(void) {\n\t$0\n\treturn 0;\n}' },
              { label: 'for', kind: monaco.languages.CompletionItemKind.Snippet, insertText: 'for ($1; $2; $3) {\n\t$0\n}' },
              { label: 'if', kind: monaco.languages.CompletionItemKind.Snippet, insertText: 'if ($1) {\n\t$0\n}' }
            ];
            return { suggestions };
          }
        });
      } catch (e) { /* completions optional */ }

      this.activePath = firstPath;
      this.welcomeActive = false;
      if (!this.openTabs.includes(firstPath)) this.openTabs = [firstPath];
      this.renderTabs();
      this.showEditorSurface();
      this.editor.setPosition({ lineNumber: 23, column: 2 });
      this.updateStatusCursor(23, 2);
      this.refreshDirtyState();
      this.runLint();
      this.fireReady();
    },

    setupFallback() {
      if (this.mode === 'fallback') return;
      this.mode = 'fallback';
      const mount = document.getElementById('monaco-editor-mount');
      mount.innerHTML =
        '<div class="fallback-editor-wrap">' +
        '<pre class="fallback-gutter" aria-hidden="true"></pre>' +
        '<textarea class="fallback-textarea" spellcheck="false" aria-label="Code editor"></textarea>' +
        '</div>';
      this.fallbackTextarea = mount.querySelector('.fallback-textarea');
      this.fallbackGutter = mount.querySelector('.fallback-gutter');
      const firstPath = 'c-practical/half-diamond.c';
      const content = App.Explorer ? App.Explorer.getContent(firstPath) : '';
      this.fallbackContents.set(firstPath, content);
      this.fallbackTextarea.value = content;
      this.activePath = firstPath;
      this.welcomeActive = false;
      if (!this.openTabs.includes(firstPath)) this.openTabs = [firstPath];
      this.updateGutter();
      const sync = () => {
        if (this.activePath) this.fallbackContents.set(this.activePath, this.fallbackTextarea.value);
        this.updateGutter();
        this.refreshDirtyState();
        this.debouncedLint();
      };
      this.fallbackTextarea.addEventListener('input', sync);
      this.fallbackTextarea.addEventListener('keyup', () => this.updateFallbackCursor());
      this.fallbackTextarea.addEventListener('click', () => this.updateFallbackCursor());
      this.fallbackTextarea.addEventListener('scroll', () => {
        if (this.fallbackGutter) this.fallbackGutter.scrollTop = this.fallbackTextarea.scrollTop;
      });
      this.renderTabs();
      this.showEditorSurface();
      this.updateStatusCursor(23, 2);
      this.refreshDirtyState();
      this.runLint();
      this.fireReady();
    },

    updateGutter() {
      if (!this.fallbackGutter || !this.fallbackTextarea) return;
      const count = this.fallbackTextarea.value.split('\n').length;
      let html = '';
      for (let i = 1; i <= count; i++) html += i + (i < count ? '\n' : '');
      this.fallbackGutter.textContent = html;
    },

    updateFallbackCursor() {
      if (!this.fallbackTextarea) return;
      const pos = this.fallbackTextarea.selectionStart || 0;
      const before = this.fallbackTextarea.value.slice(0, pos);
      const line = before.split('\n').length;
      const col = pos - before.lastIndexOf('\n');
      this.updateStatusCursor(line, col);
    },

    layout() {
      if (this.editor) { try { this.editor.layout(); } catch (e) {} }
    },

    getModelContent(path) {
      if (this.mode === 'monaco' && this.models.has(path)) return this.models.get(path).getValue();
      if (this.fallbackContents.has(path)) {
        if (path === this.activePath && this.fallbackTextarea) return this.fallbackTextarea.value;
        return this.fallbackContents.get(path);
      }
      return '';
    },

    getActiveCode() {
      if (this.welcomeActive || !this.activePath) return '';
      if (this.mode === 'monaco' && this.editor) return this.editor.getValue();
      if (this.mode === 'fallback' && this.fallbackTextarea) return this.fallbackTextarea.value;
      return this.getModelContent(this.activePath);
    },

    getActivePath() {
      return this.welcomeActive ? null : this.activePath;
    },

    isDirty(path) {
      if (!path || !App.Explorer) return false;
      return this.getModelContent(path) !== App.Explorer.getSavedContent(path);
    },

    refreshDirtyState() {
      this.renderTabs();
      if (App.Explorer && App.Explorer.renderTree) App.Explorer.renderTree();
    },

    pushHistory(state) {
      const key = state.welcome ? 'welcome' : state.path;
      if (this.history[this.historyIndex] === key) return;
      this.history = this.history.slice(0, this.historyIndex + 1);
      this.history.push(key);
      this.historyIndex = this.history.length - 1;
      this.updateNavButtons();
    },

    updateNavButtons() {
      const back = document.getElementById('nav-back');
      const fwd = document.getElementById('nav-forward');
      if (back) {
        const dis = this.historyIndex <= 0;
        back.disabled = dis;
        back.classList.toggle('disabled', dis);
      }
      if (fwd) {
        const dis = this.historyIndex >= this.history.length - 1;
        fwd.disabled = dis;
        fwd.classList.toggle('disabled', dis);
      }
    },

    goBack() {
      if (this.historyIndex <= 0) return;
      this.historyIndex--;
      this.applyHistory(this.history[this.historyIndex]);
      this.updateNavButtons();
    },

    goForward() {
      if (this.historyIndex >= this.history.length - 1) return;
      this.historyIndex++;
      this.applyHistory(this.history[this.historyIndex]);
      this.updateNavButtons();
    },

    applyHistory(key) {
      if (key === 'welcome') this.showWelcome(false);
      else this.openFile(key, false);
    },

    openFile(path, pushHistory = true) {
      if (!path) return;
      if (!this.openTabs.includes(path)) this.openTabs.push(path);
      this.activePath = path;
      this.welcomeActive = false;
      this.renderTabs();
      this.showEditorSurface();
      if (this.mode === 'monaco' && this.editor) {
        let model = this.models.get(path);
        if (!model) {
          const content = App.Explorer ? App.Explorer.getContent(path) : '';
          model = this.monaco.editor.createModel(content, this.languageFor(path));
          this.models.set(path, model);
        }
        this.editor.setModel(model);
        this.editor.focus();
      } else if (this.mode === 'fallback' && this.fallbackTextarea) {
        if (!this.fallbackContents.has(path)) {
          this.fallbackContents.set(path, App.Explorer ? App.Explorer.getContent(path) : '');
        }
        this.fallbackTextarea.value = this.fallbackContents.get(path);
        this.updateGutter();
        this.fallbackTextarea.focus();
      }
      this.updateBreadcrumb();
      this.runLint();
      if (App.Explorer) {
        App.Explorer.selectedPath = path;
        App.Explorer.renderTree();
        App.Explorer.renderOutline();
      }
      if (pushHistory) this.pushHistory({ path });
      this.updateNavButtons();
    },

    languageFor(path) {
      if (/\.c$/i.test(path)) return 'c';
      if (/\.cpp$|\.cc$|\.cxx$/i.test(path)) return 'cpp';
      if (/\.h$/i.test(path)) return 'c';
      if (/\.txt$|\.md$/i.test(path)) return 'plaintext';
      return 'plaintext';
    },

    showWelcome(pushHistory = true) {
      this.welcomeActive = true;
      this.welcomeOpen = true;
      this.renderTabs();
      const mount = document.getElementById('monaco-editor-mount');
      const welcome = document.getElementById('welcome-view');
      const empty = document.getElementById('empty-editor-view');
      if (mount) mount.style.display = 'none';
      if (welcome) { welcome.classList.remove('hidden'); this.renderWelcome(); }
      if (empty) empty.classList.add('hidden');
      this.updateBreadcrumb();
      if (pushHistory) this.pushHistory({ welcome: true });
      this.updateNavButtons();
    },

    showEditorSurface() {
      const mount = document.getElementById('monaco-editor-mount');
      const welcome = document.getElementById('welcome-view');
      const empty = document.getElementById('empty-editor-view');
      if (this.welcomeActive) return;
      if (mount) mount.style.display = '';
      if (welcome) welcome.classList.add('hidden');
      if (empty) empty.classList.add('hidden');
      // Defer layout until visible
      requestAnimationFrame(() => this.layout());
    },

    showEmptyState() {
      const mount = document.getElementById('monaco-editor-mount');
      const welcome = document.getElementById('welcome-view');
      const empty = document.getElementById('empty-editor-view');
      if (mount) mount.style.display = 'none';
      if (welcome) welcome.classList.add('hidden');
      if (empty) empty.classList.remove('hidden');
    },

    closeFile(path, force = false) {
      const idx = this.openTabs.indexOf(path);
      if (idx >= 0) this.openTabs.splice(idx, 1);
      if (this.mode === 'monaco' && this.models.has(path)) {
        if (force || !this.isDirty(path)) {
          const m = this.models.get(path);
          this.models.delete(path);
          try { m.dispose(); } catch (e) {}
        }
      }
      if (this.activePath === path) {
        if (this.openTabs.length) {
          this.openFile(this.openTabs[this.openTabs.length - 1]);
        } else if (this.welcomeOpen) {
          this.showWelcome();
        } else {
          this.activePath = null;
          this.welcomeActive = false;
          this.renderTabs();
          this.showEmptyState();
          this.updateBreadcrumb();
        }
      } else {
        this.renderTabs();
      }
    },

    closeWelcome() {
      this.welcomeOpen = false;
      if (this.welcomeActive) {
        if (this.openTabs.length) this.openFile(this.openTabs[0]);
        else {
          this.welcomeActive = false;
          this.renderTabs();
          this.showEmptyState();
          this.updateBreadcrumb();
        }
      } else {
        this.renderTabs();
      }
    },

    renameFile(oldPath, newPath, newName) {
      const tabIdx = this.openTabs.indexOf(oldPath);
      if (tabIdx >= 0) this.openTabs[tabIdx] = newPath;
      if (this.activePath === oldPath) this.activePath = newPath;
      if (this.mode === 'monaco' && this.models.has(oldPath)) {
        const model = this.models.get(oldPath);
        this.models.delete(oldPath);
        this.models.set(newPath, model);
        try { this.monaco.editor.setModelLanguage(model, this.languageFor(newPath)); } catch (e) {}
      }
      if (this.fallbackContents.has(oldPath)) {
        this.fallbackContents.set(newPath, this.fallbackContents.get(oldPath));
        this.fallbackContents.delete(oldPath);
      }
      this.history = this.history.map(h => h === oldPath ? newPath : h);
      this.renderTabs();
      this.updateBreadcrumb();
    },

    renderTabs() {
      const list = document.getElementById('tabs-list');
      if (!list) return;
      const closeSvg = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 4L12 12M12 4L4 12" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>';
      let html = '';
      if (this.welcomeOpen) {
        html += '<div class="editor-tab' + (this.welcomeActive ? ' active' : '') + '" data-tab="__welcome" role="tab">' +
          '<span class="tab-icon"><img src="assets/icons/vscode.svg" alt="" width="16" height="16"></span>' +
          '<span class="tab-label">Welcome</span>' +
          '<button class="tab-close-btn" type="button" data-close="__welcome" aria-label="Close Welcome">' + closeSvg + '</button></div>';
      }
      this.openTabs.forEach(path => {
        const name = path.split('/').pop();
        const active = !this.welcomeActive && path === this.activePath;
        const dirty = this.isDirty(path);
        const icon = /\.c$|\.h$/i.test(name)
          ? '<img src="assets/icons/c-file.svg" alt="" width="16" height="16">'
          : '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 1.5H10L12.5 4V14.5H4Z" stroke="#8c8c8c" stroke-width="1.1"/><path d="M10 1.5V4H12.5" stroke="#8c8c8c" stroke-width="1.1"/></svg>';
        html += '<div class="editor-tab' + (active ? ' active' : '') + (dirty ? ' dirty' : '') + '" data-tab="' + escapeAttr(path) + '" role="tab">' +
          '<span class="tab-icon">' + icon + '</span>' +
          '<span class="tab-label">' + escapeHtml(name) + '</span>' +
          '<button class="tab-close-btn" type="button" data-close="' + escapeAttr(path) + '" aria-label="Close ' + escapeAttr(name) + '">' +
          (dirty ? '<span class="tab-dirty-dot"></span><span class="icon-close">' + closeSvg + '</span>' : closeSvg) +
          '</button></div>';
      });
      list.innerHTML = html;
      list.querySelectorAll('.editor-tab').forEach(tabEl => {
        tabEl.addEventListener('click', (e) => {
          const closeBtn = e.target.closest('[data-close]');
          if (closeBtn) {
            e.stopPropagation();
            const target = closeBtn.dataset.close;
            if (target === '__welcome') this.closeWelcome();
            else {
              if (this.isDirty(target) && !window.confirm('Close unsaved file "' + target.split('/').pop() + '"?')) return;
              this.closeFile(target, true);
            }
            return;
          }
          const target = tabEl.dataset.tab;
          if (target === '__welcome') this.showWelcome();
          else this.openFile(target);
        });
        tabEl.addEventListener('auxclick', (e) => {
          if (e.button === 1) {
            const target = tabEl.dataset.tab;
            if (target === '__welcome') this.closeWelcome();
            else this.closeFile(target, true);
          }
        });
      });
      // Title reflects active file like real VS Code
      const activeName = this.welcomeActive ? 'Welcome' : (this.activePath ? this.activePath.split('/').pop() : '');
      document.title = (activeName ? activeName + ' - ' : '') + 'c-practical - Visual Studio Code';
    },

    renderWelcome() {
      const el = document.getElementById('welcome-view');
      if (!el || el.dataset.built) return;
      el.dataset.built = '1';
      el.innerHTML =
        '<div class="welcome-container">' +
        '<div class="welcome-hero"><h1>Visual Studio Code</h1><p>Editing evolved.</p></div>' +
        '<div class="welcome-grid">' +
        '<div class="welcome-section"><h2>Start</h2><div class="welcome-link-list">' +
        '<button class="welcome-action-link" data-welcome="new-file" type="button">New File...</button>' +
        '<button class="welcome-action-link" data-welcome="open-file" type="button">Open File...</button>' +
        '<button class="welcome-action-link" data-welcome="open-folder" type="button">Open Folder...</button>' +
        '<button class="welcome-action-link" data-welcome="open-chat" type="button">Open Chat</button>' +
        '</div><h2>Recent</h2>' +
        '<div class="welcome-recent-item"><img src="assets/icons/c-file.svg" alt="" width="15" height="15"><span>c-practical</span><span class="welcome-recent-path">C:\\c-practical</span></div>' +
        '<div class="welcome-recent-item"><span style="color:#8c8c8c">1.c</span><span class="welcome-recent-path">C:\\c-practical\\1.c</span></div>' +
        '</div>' +
        '<div class="welcome-section"><h2>Walkthroughs</h2>' +
        '<div class="welcome-card" data-welcome="walkthrough"><div class="welcome-card-title">Get Started with VS Code</div><div class="welcome-card-desc">Customize your editor, learn the basics, and set up hot keys.</div></div>' +
        '<div class="welcome-card" data-welcome="walkthrough"><div class="welcome-card-title">Learn the Fundamentals</div><div class="welcome-card-desc">Work with files, search, source control, debugging and extensions.</div></div>' +
        '</div></div></div>';
      el.addEventListener('click', (e) => {
        const t = e.target.closest('[data-welcome]');
        if (!t) return;
        const action = t.dataset.welcome;
        if (action === 'new-file') {
          if (App.Interactions && App.Interactions.setView) App.Interactions.setView('explorer');
          if (App.Explorer) App.Explorer.createEntry('file');
        } else if (action === 'open-file') {
          this.openFile('c-practical/half-diamond.c');
        } else if (action === 'open-folder') {
          if (App.Interactions) App.Interactions.toast('Workspace already open: c-practical');
        } else if (action === 'open-chat' || action === 'walkthrough') {
          if (App.Interactions && App.Interactions.openPalette) App.Interactions.openPalette('commands');
        }
      });
    },

    currentFunctionAt(code, lineNumber) {
      const lines = (code || '').split('\n');
      const re = /^\s*(?:static\s+|inline\s+)?[A-Za-z_][\w\s\*]*?\b([A-Za-z_]\w*)\s*\(([^)]*)\)\s*\{?\s*$/;
      let found = null;
      for (let i = 0; i < Math.min(lineNumber, lines.length); i++) {
        const m = lines[i].match(re);
        if (m && !['if', 'for', 'while', 'switch', 'sizeof'].includes(m[1])) {
          found = { name: m[1], params: (m[2] || '').trim(), line: i + 1 };
        }
      }
      return found;
    },

    updateBreadcrumb() {
      const bar = document.getElementById('breadcrumb-bar');
      if (!bar) return;
      if (this.welcomeActive || !this.activePath) {
        bar.innerHTML = this.welcomeActive
          ? '<span class="breadcrumb-item">Welcome</span>'
          : '';
        return;
      }
      const name = this.activePath.split('/').pop();
      const code = this.getActiveCode();
      let line = 1;
      if (this.mode === 'monaco' && this.editor) {
        const pos = this.editor.getPosition();
        line = pos ? pos.lineNumber : 1;
      }
      const fn = this.currentFunctionAt(code, line);
      const fnLabel = fn ? fn.name + '(' + (fn.params || '') + ')' : name;
      const isC = /\.c$/i.test(name);
      bar.innerHTML =
        '<span class="breadcrumb-item" data-crumb="file">' +
        (isC ? '<img src="assets/icons/c-file.svg" alt="" width="13" height="13">' : '') +
        escapeHtml(name) + '</span>' +
        '<span class="breadcrumb-sep"><svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M6 4L10 8L6 12" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
        '<span class="breadcrumb-item" data-crumb="fn">' +
        '<svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M5.5 3L2.5 8L5.5 13M10.5 3L13.5 8L10.5 13" stroke="#b180d7" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        escapeHtml(fnLabel) + '</span>';
    },

    updateStatusCursor(line, col) {
      const el = document.getElementById('status-cursor');
      if (el) el.textContent = 'Ln ' + line + ', Col ' + col;
    },

    stripStringsAndComments(code) {
      return code
        .replace(/"([^"\\]|\\.)*"/g, '""')
        .replace(/'(\\.|[^'\\])*'/g, "''")
        .replace(/\/\/.*$/gm, '')
        .replace(/\/\*[\s\S]*?\*\//g, '');
    },

    checkCSyntax(code, filename) {
      const issues = [];
      const stripped = this.stripStringsAndComments(code || '');
      const stack = [];
      const closers = { ')': '(', ']': '[', '}': '{' };
      stripped.split('\n').forEach((lineText, idx) => {
        const lineNo = idx + 1;
        for (const ch of lineText) {
          if ('([{'.includes(ch)) stack.push({ ch, line: lineNo });
          else if (')]}'.includes(ch)) {
            const open = stack.pop();
            if (!open || open.ch !== closers[ch]) {
              issues.push({ line: lineNo, message: "Unexpected '" + ch + "'", severity: 8 });
            }
          }
        }
      });
      stack.forEach(o => issues.push({ line: o.line, message: "Unclosed '" + o.ch + "'", severity: 8 }));
      if (/\b(printf|scanf|fprintf|sprintf|puts|putchar)\s*\(/.test(code) && !/#include\s*<stdio\.h>/.test(code)) {
        issues.push({ line: 1, message: "missing '#include <stdio.h>' for stdio functions", severity: 4 });
      }
      if (code && !/\bmain\s*\(/.test(code)) {
        issues.push({ line: 1, message: "no 'main' function found", severity: 4 });
      }
      return issues.sort((a, b) => a.line - b.line);
    },

    debouncedLint() {
      clearTimeout(this._lintTimer);
      this._lintTimer = setTimeout(() => this.runLint(), 350);
    },

    runLint() {
      if (this.welcomeActive || !this.activePath) return;
      const path = this.activePath;
      const code = this.getActiveCode();
      const issues = this.checkCSyntax(code, path);
      const errors = issues.filter(i => i.severity >= 8).length;
      const warnings = issues.length - errors;
      const errEl = document.getElementById('status-error-count');
      const warnEl = document.getElementById('status-warning-count');
      if (errEl) errEl.textContent = String(errors);
      if (warnEl) warnEl.textContent = String(warnings);
      const problemsBtn = document.getElementById('status-problems');
      if (problemsBtn) problemsBtn.dataset.tooltip = issues.length ? (errors + ' problem(s)') : 'No Problems';
      if (this.mode === 'monaco' && this.editor && this.monaco) {
        const model = this.editor.getModel();
        const markers = issues.map(i => ({
          severity: this.monaco.MarkerSeverity.Error,
          message: i.message,
          startLineNumber: i.line,
          startColumn: 1,
          endLineNumber: i.line,
          endColumn: 2
        }));
        this.monaco.editor.setModelMarkers(model, 'c-lint', markers);
      }
      if (App.Terminal && App.Terminal.renderProblems) App.Terminal.renderProblems(issues, path);
    },

    saveActive() {
      if (this.welcomeActive || !this.activePath) return false;
      const path = this.activePath;
      const code = this.getActiveCode();
      if (App.Explorer) App.Explorer.setSavedContent(path, code);
      if (this.mode === 'monaco' && this.models.has(path)) {
        // Model content stays; saved snapshot now matches Explorer store
      }
      this.refreshDirtyState();
      this.runLint();
      if (App.Interactions) App.Interactions.toast('Saved ' + path.split('/').pop());
      return true;
    },

    saveAll() {
      let saved = 0;
      this.openTabs.forEach(p => {
        if (this.isDirty(p)) {
          const code = this.getModelContent(p);
          if (App.Explorer) App.Explorer.setSavedContent(p, code);
          saved++;
        }
      });
      this.refreshDirtyState();
      if (App.Interactions) App.Interactions.toast(saved ? ('Saved ' + saved + ' file(s)') : 'All files saved');
      return saved;
    },

    toggleMinimap() {
      this.minimapEnabled = !this.minimapEnabled;
      if (this.mode === 'monaco' && this.editor) {
        this.editor.updateOptions({ minimap: { enabled: this.minimapEnabled, renderCharacters: true, maxColumn: 90, showSlider: 'always' } });
      }
      if (App.Interactions) App.Interactions.toast('Minimap ' + (this.minimapEnabled ? 'shown' : 'hidden'));
      return this.minimapEnabled;
    },

    goToLine(line, col = 1) {
      if (this.welcomeActive) this.openFile(this.activePath || 'c-practical/1.c');
      if (this.mode === 'monaco' && this.editor) {
        this.openFile(this.activePath, false);
        this.editor.setPosition({ lineNumber: Math.max(1, line), column: Math.max(1, col) });
        this.editor.revealLineInCenter(line);
        this.editor.focus();
      } else if (this.mode === 'fallback' && this.fallbackTextarea) {
        const lines = this.fallbackTextarea.value.split('\n');
        let pos = 0;
        for (let i = 0; i < Math.min(line - 1, lines.length); i++) pos += lines[i].length + 1;
        this.fallbackTextarea.focus();
        this.fallbackTextarea.setSelectionRange(pos + col - 1, pos + col - 1);
        this.fallbackTextarea.scrollTop = Math.max(0, (line - 3) * 22);
        this.updateFallbackCursor();
      }
    },

    runEditorCommand(id) {
      if (this.mode !== 'monaco' || !this.editor) return false;
      try { this.editor.trigger('vscode-clone', id, null); return true; } catch (e) { return false; }
    }
  };

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function escapeAttr(s) { return escapeHtml(s); }

  App.Editor = Editor;
})();
