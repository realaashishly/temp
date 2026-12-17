/* Menus, context menus, command palette, tooltips, resizers, window controls, shortcuts */
(function () {
  const App = (window.VSCodeClone = window.VSCodeClone || {});

  const Interactions = {
    openMenuEl: null,
    paletteMode: 'files',
    paletteSelectedIdx: 0,
    paletteItems: [],
    tooltipTimer: null,
    notifications: [],

    toast(message) {
      const container = document.getElementById('toast-container');
      if (!container) return;
      const toast = document.createElement('div');
      toast.className = 'toast-item';
      toast.textContent = message;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s';
        setTimeout(() => toast.remove(), 320);
      }, 2800);
    },

    notify(message) {
      this.notifications.push({ text: message, time: Date.now() });
      this.renderNotifications();
    },

    renderNotifications() {
      const body = document.getElementById('notifications-body');
      if (!body) return;
      if (!this.notifications.length) {
        body.innerHTML = '<div class="notif-empty">No new notifications</div>';
        return;
      }
      body.innerHTML = this.notifications.slice().reverse().map(n =>
        '<div class="notification-entry">' + escapeHtml(n.text) + '</div>'
      ).join('');
    },

    /* ---------- Dropdown / context menus ---------- */
    closeMenus() {
      document.querySelectorAll('.menu-item.open').forEach(el => el.classList.remove('open'));
      ['menu-dropdown', 'context-menu'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
      });
      this.openMenuEl = null;
    },

    showDropdown(x, y, items, containerId) {
      this.closeMenus();
      const el = document.getElementById(containerId || 'menu-dropdown');
      if (!el) return;
      el.innerHTML = items.map((item, idx) => {
        if (item.sep) return '<div class="dropdown-sep"></div>';
        return '<button class="dropdown-item" type="button" data-idx="' + idx + '"' + (item.disabled ? ' disabled' : '') + '>' +
          '<span>' + escapeHtml(item.label) + '</span>' +
          (item.shortcut ? '<span class="dropdown-shortcut">' + escapeHtml(item.shortcut) + '</span>' : '') +
          '</button>';
      }).join('');
      el.classList.remove('hidden');
      const w = 230;
      const h = Math.min(window.innerHeight - 8, items.length * 28 + 12);
      el.style.left = Math.max(4, Math.min(x, window.innerWidth - w - 6)) + 'px';
      el.style.top = Math.max(4, Math.min(y, window.innerHeight - h - 6)) + 'px';
      el.querySelectorAll('.dropdown-item').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = items[parseInt(btn.dataset.idx, 10)];
          this.closeMenus();
          if (item && item.action) item.action();
        });
      });
    },

    showContextMenu(x, y, items) {
      this.showDropdown(x, y, items, 'context-menu');
    },

    menuDefinitions() {
      const ed = () => App.Editor;
      const ex = () => App.Explorer;
      const term = () => App.Terminal;
      const self = this;
      return {
        File: [
          { label: 'New Text File', shortcut: 'Ctrl+N', action: () => ex() && ex().createEntry('file') },
          { label: 'New Folder...', action: () => ex() && ex().createEntry('folder') },
          { sep: true },
          { label: 'Save', shortcut: 'Ctrl+S', action: () => ed() && ed().saveActive() },
          { label: 'Save All', action: () => ed() && ed().saveAll() },
          { sep: true },
          { label: 'Close Editor', shortcut: 'Ctrl+W', action: () => { const p = ed() && ed().getActivePath(); if (p) ed().closeFile(p); } }
        ],
        Edit: [
          { label: 'Undo', shortcut: 'Ctrl+Z', action: () => { if (ed()) ed().runEditorCommand('undo'); } },
          { label: 'Redo', shortcut: 'Ctrl+Y', action: () => { if (ed()) ed().runEditorCommand('redo'); } },
          { sep: true },
          { label: 'Cut', shortcut: 'Ctrl+X', action: () => { if (ed()) ed().runEditorCommand('cut'); } },
          { label: 'Copy', shortcut: 'Ctrl+C', action: () => { if (ed()) ed().runEditorCommand('copy'); } },
          { label: 'Paste', shortcut: 'Ctrl+V', action: () => { if (ed()) ed().runEditorCommand('paste'); } },
          { sep: true },
          { label: 'Find', shortcut: 'Ctrl+F', action: () => { if (ed()) ed().runEditorCommand('actions.find'); } },
          { label: 'Replace', shortcut: 'Ctrl+H', action: () => { if (ed()) ed().runEditorCommand('editor.action.startFindReplaceAction'); } },
          { sep: true },
          { label: 'Select All', shortcut: 'Ctrl+A', action: () => { if (ed()) ed().runEditorCommand('actions.selectAll'); } }
        ],
        Selection: [
          { label: 'Select All', shortcut: 'Ctrl+A', action: () => { if (ed()) ed().runEditorCommand('actions.selectAll'); } },
          { label: 'Expand Selection', action: () => { if (ed()) ed().runEditorCommand('editor.action.smartSelect.expand'); } },
          { label: 'Shrink Selection', action: () => { if (ed()) ed().runEditorCommand('editor.action.smartSelect.shrink'); } }
        ],
        View: [
          { label: 'Explorer', shortcut: 'Ctrl+Shift+E', action: () => self.setView('explorer') },
          { label: 'Search', shortcut: 'Ctrl+Shift+F', action: () => self.setView('search') },
          { label: 'Source Control', shortcut: 'Ctrl+Shift+G', action: () => self.setView('scm') },
          { label: 'Run and Debug', shortcut: 'Ctrl+Shift+D', action: () => self.setView('debug') },
          { label: 'Extensions', shortcut: 'Ctrl+Shift+X', action: () => self.setView('extensions') },
          { sep: true },
          { label: 'Toggle Primary Side Bar', shortcut: 'Ctrl+B', action: () => self.toggleSidebar() },
          { label: 'Toggle Panel', shortcut: 'Ctrl+J', action: () => term() && term().togglePanel() },
          { label: 'Toggle Minimap', action: () => ed() && ed().toggleMinimap() },
          { label: 'Welcome', action: () => ed() && ed().showWelcome() }
        ],
        Go: [
          { label: 'Go to File...', shortcut: 'Ctrl+P', action: () => self.openPalette('files') },
          { label: 'Go to Line/Column...', shortcut: 'Ctrl+G', action: () => self.openPalette('line') },
          { sep: true },
          { label: 'Back', shortcut: 'Alt+Left', action: () => ed() && ed().goBack() },
          { label: 'Forward', shortcut: 'Alt+Right', action: () => ed() && ed().goForward() }
        ],
        Run: [
          { label: 'Run C Code', shortcut: 'F5', action: () => term() && term().runActive() },
          { label: 'Compile with gcc', action: () => { if (term()) { term().openPanel('terminal'); const p = ed() && ed().getActivePath(); if (p) term().compileAndReport(p); } } }
        ],
        Terminal: [
          { label: 'New Terminal', shortcut: 'Ctrl+Shift+`', action: () => { if (term()) { term().openPanel('terminal'); term().appendLine('New terminal started (PowerShell 7.4.1)', 'terminal-line-dim'); term().focusInput(); } } },
          { label: 'Toggle Panel', shortcut: 'Ctrl+`', action: () => term() && term().togglePanel() },
          { label: 'Clear Terminal', action: () => term() && term().clearOutput() }
        ],
        Help: [
          { label: 'Welcome', action: () => ed() && ed().showWelcome() },
          { label: 'About Visual Studio Code', action: () => self.toast('Visual Studio Code Clone — Monaco editor, simulated gcc toolchain') }
        ]
      };
    },

    bindMenus() {
      document.querySelectorAll('.menubar-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const name = btn.dataset.menu;
          const items = this.menuDefinitions()[name] || [];
          if (this.openMenuEl === btn) { this.closeMenus(); return; }
          const r = btn.getBoundingClientRect();
          this.showDropdown(r.left, r.bottom + 2, items, 'menu-dropdown');
          btn.classList.add('open');
          this.openMenuEl = btn;
        });
        btn.addEventListener('mouseenter', () => {
          if (this.openMenuEl && this.openMenuEl !== btn) {
            const name = btn.dataset.menu;
            const items = this.menuDefinitions()[name] || [];
            const r = btn.getBoundingClientRect();
            this.showDropdown(r.left, r.bottom + 2, items, 'menu-dropdown');
            document.querySelectorAll('.menubar-item.open').forEach(el => el.classList.remove('open'));
            btn.classList.add('open');
            this.openMenuEl = btn;
          }
        });
      });
    },

    /* ---------- Sidebar views & layout toggles ---------- */
    setView(view) {
      const sidebar = document.getElementById('sidebar');
      const resizer = document.getElementById('sidebar-resizer');
      document.querySelectorAll('.activity-btn[data-view]').forEach(b => {
        const active = b.dataset.view === view;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      ['explorer', 'search', 'scm', 'debug', 'extensions'].forEach(v => {
        const el = document.getElementById('view-' + v);
        if (el) el.classList.toggle('active', v === view);
      });
      if (sidebar && sidebar.classList.contains('collapsed')) {
        sidebar.classList.remove('collapsed');
        if (resizer) resizer.classList.remove('collapsed');
      }
      if (App.Editor) App.Editor.layout();
    },

    toggleSidebar(force) {
      const sidebar = document.getElementById('sidebar');
      const resizer = document.getElementById('sidebar-resizer');
      if (!sidebar) return;
      const collapsed = sidebar.classList.contains('collapsed');
      const next = force !== undefined ? force : !collapsed;
      sidebar.classList.toggle('collapsed', next);
      if (resizer) resizer.classList.toggle('collapsed', next);
      requestAnimationFrame(() => { if (App.Editor) App.Editor.layout(); });
    },

    toggleMinimap() {
      if (App.Editor) App.Editor.toggleMinimap();
    },

    /* ---------- Command palette ---------- */
    commandList() {
      const defs = this.menuDefinitions();
      const out = [];
      Object.keys(defs).forEach(menu => {
        defs[menu].forEach(item => {
          if (item.sep || !item.label) return;
          out.push({ label: item.label, desc: menu + ' menu', shortcut: item.shortcut || '', action: item.action });
        });
      });
      out.push({ label: 'Toggle Primary Side Bar', desc: 'View', action: () => this.toggleSidebar() });
      out.push({ label: 'Toggle Panel', desc: 'View', action: () => App.Terminal && App.Terminal.togglePanel() });
      out.push({ label: 'Toggle Minimap', desc: 'View', action: () => App.Editor && App.Editor.toggleMinimap() });
      out.push({ label: 'Welcome: Show Welcome', desc: 'Help', action: () => App.Editor && App.Editor.showWelcome() });
      return out;
    },

    openPalette(mode) {
      this.paletteMode = mode || 'files';
      const overlay = document.getElementById('command-palette-overlay');
      const input = document.getElementById('command-palette-input');
      if (!overlay || !input) return;
      overlay.classList.remove('hidden');
      input.value = mode === 'commands' ? '>' : mode === 'line' ? ':' : '';
      input.placeholder = mode === 'files' ? 'Search files by name (type > for commands, : for Go to Line)' : 'Type a command or search...';
      this.refreshPalette();
      setTimeout(() => input.focus(), 10);
    },

    closePalette() {
      const overlay = document.getElementById('command-palette-overlay');
      if (overlay) overlay.classList.add('hidden');
      if (App.Editor && App.Editor.editor) App.Editor.editor.focus();
    },

    refreshPalette() {
      const input = document.getElementById('command-palette-input');
      const list = document.getElementById('command-palette-list');
      if (!input || !list) return;
      const raw = input.value;
      let mode = this.paletteMode;
      let query = raw.trim();
      if (query.startsWith('>')) { mode = 'commands'; query = query.slice(1).trim(); }
      else if (query.startsWith(':')) { mode = 'line'; query = query.slice(1).trim(); }

      if (mode === 'line') {
        this.paletteItems = [{ label: query ? ('Go to line ' + query) : 'Go to Line/Column...', desc: 'Type a line number and press Enter', lineQuery: query }];
      } else if (mode === 'commands') {
        const q = query.toLowerCase();
        this.paletteItems = this.commandList().filter(c => !q || c.label.toLowerCase().includes(q));
      } else {
        const files = App.Explorer ? App.Explorer.flattenFiles() : [];
        const q = query.toLowerCase();
        this.paletteItems = files
          .filter(f => !q || f.name.toLowerCase().includes(q) || f.path.toLowerCase().includes(q))
          .map(f => ({ label: f.name, desc: f.path, filePath: f.path }));
      }
      this.paletteSelectedIdx = 0;
      if (!this.paletteItems.length) {
        list.innerHTML = '<div class="palette-item"><span>No results found</span></div>';
        return;
      }
      list.innerHTML = this.paletteItems.map((item, i) =>
        '<button class="palette-item' + (i === this.paletteSelectedIdx ? ' selected' : '') + '" type="button" data-idx="' + i + '">' +
        '<span>' + escapeHtml(item.label) + (item.shortcut ? ' <span class="palette-item-sub">' + escapeHtml(item.shortcut) + '</span>' : '') + '</span>' +
        '<span class="palette-item-sub">' + escapeHtml(item.desc || '') + '</span></button>'
      ).join('');
      list.querySelectorAll('.palette-item').forEach(el => {
        el.addEventListener('click', () => this.runPaletteItem(parseInt(el.dataset.idx, 10)));
        el.addEventListener('mouseenter', () => {
          this.paletteSelectedIdx = parseInt(el.dataset.idx, 10);
          list.querySelectorAll('.palette-item').forEach((n, j) => n.classList.toggle('selected', j === this.paletteSelectedIdx));
        });
      });
    },

    runPaletteItem(idx) {
      const item = this.paletteItems[idx];
      if (!item) return;
      const input = document.getElementById('command-palette-input');
      const raw = input ? input.value.trim() : '';
      const modeLine = raw.startsWith(':') || this.paletteMode === 'line';
      this.closePalette();
      if (item.lineQuery !== undefined || modeLine) {
        const lineNum = parseInt((item.lineQuery || raw.replace(/^:/, '')).trim(), 10);
        if (!Number.isNaN(lineNum) && App.Editor) App.Editor.goToLine(lineNum, 1);
        return;
      }
      if (item.filePath) {
        if (App.Editor) App.Editor.openFile(item.filePath);
        return;
      }
      if (item.action) item.action();
    },

    bindPalette() {
      const overlay = document.getElementById('command-palette-overlay');
      const input = document.getElementById('command-palette-input');
      if (!overlay || !input) return;
      overlay.addEventListener('click', (e) => { if (e.target === overlay) this.closePalette(); });
      input.addEventListener('input', () => this.refreshPalette());
      input.addEventListener('keydown', (e) => {
        const list = document.getElementById('command-palette-list');
        if (e.key === 'Escape') { this.closePalette(); }
        else if (e.key === 'ArrowDown') {
          e.preventDefault();
          this.paletteSelectedIdx = Math.min(this.paletteItems.length - 1, this.paletteSelectedIdx + 1);
          if (list) list.querySelectorAll('.palette-item').forEach((n, j) => n.classList.toggle('selected', j === this.paletteSelectedIdx));
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          this.paletteSelectedIdx = Math.max(0, this.paletteSelectedIdx - 1);
          if (list) list.querySelectorAll('.palette-item').forEach((n, j) => n.classList.toggle('selected', j === this.paletteSelectedIdx));
        } else if (e.key === 'Enter') {
          e.preventDefault();
          this.runPaletteItem(this.paletteSelectedIdx);
        }
      });
    },

    /* ---------- Tooltips ---------- */
    bindTooltips() {
      const tip = document.getElementById('vs-tooltip');
      if (!tip) return;
      const show = (el) => {
        const text = el.getAttribute('data-tooltip');
        if (!text) return;
        tip.textContent = text;
        tip.classList.remove('hidden');
        const r = el.getBoundingClientRect();
        const tw = tip.offsetWidth;
        let left = r.left + r.width / 2 - tw / 2;
        left = Math.max(6, Math.min(left, window.innerWidth - tw - 6));
        tip.style.left = left + 'px';
        tip.style.top = (r.bottom + 8) + 'px';
      };
      const hide = () => tip.classList.add('hidden');
      document.addEventListener('mouseover', (e) => {
        const el = e.target.closest('[data-tooltip]');
        if (!el) return;
        clearTimeout(this.tooltipTimer);
        this.tooltipTimer = setTimeout(() => show(el), 420);
      });
      document.addEventListener('mouseout', (e) => {
        if (e.target.closest && e.target.closest('[data-tooltip]')) {
          clearTimeout(this.tooltipTimer);
          hide();
        }
      });
      document.addEventListener('click', hide);
    },

    /* ---------- Resizers ---------- */
    bindResizer(resizerEl, orientation, onResize) {
      if (!resizerEl) return;
      resizerEl.addEventListener('mousedown', (e) => {
        e.preventDefault();
        resizerEl.classList.add('dragging');
        const startX = e.clientX;
        const startY = e.clientY;
        const sidebarEl = document.getElementById('sidebar');
        const panelEl = document.getElementById('bottom-panel');
        const startSidebarW = sidebarEl ? sidebarEl.getBoundingClientRect().width : 335;
        const startPanelH = panelEl ? panelEl.getBoundingClientRect().height : 210;
        const move = (ev) => {
          if (orientation === 'vertical') {
            const w = Math.max(170, Math.min(600, startSidebarW + (ev.clientX - startX)));
            document.documentElement.style.setProperty('--sidebar-width', w + 'px');
          } else {
            const h = Math.max(110, Math.min(window.innerHeight * 0.7, startPanelH - (ev.clientY - startY)));
            if (panelEl) panelEl.style.height = h + 'px';
          }
          if (App.Editor) App.Editor.layout();
        };
        const up = () => {
          resizerEl.classList.remove('dragging');
          document.removeEventListener('mousemove', move);
          document.removeEventListener('mouseup', up);
          if (App.Editor) App.Editor.layout();
        };
        document.addEventListener('mousemove', move);
        document.addEventListener('mouseup', up);
      });
    },

    /* ---------- Window controls ---------- */
    bindWindowControls() {
      const shell = document.getElementById('vscode-shell');
      const banner = document.getElementById('window-restore-banner');
      const bannerText = banner ? banner.querySelector('span') : null;
      const hideWindow = (label) => {
        if (shell) shell.classList.add('window-minimized');
        if (bannerText) bannerText.textContent = label;
        if (banner) banner.classList.remove('hidden');
      };
      const showWindow = () => {
        if (shell) shell.classList.remove('window-minimized');
        if (banner) banner.classList.add('hidden');
        if (App.Editor) App.Editor.layout();
      };
      const on = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
      on('win-minimize', () => hideWindow('Visual Studio Code (Minimized)'));
      on('win-close', () => hideWindow('Visual Studio Code (Closed)'));
      on('win-restore-btn', showWindow);
      on('win-maximize', (e) => {
        if (!shell) return;
        const restored = shell.classList.toggle('restored-mode');
        const btn = e.currentTarget;
        btn.dataset.tooltip = restored ? 'Restore Down' : 'Maximize';
        btn.setAttribute('aria-label', restored ? 'Restore Down' : 'Maximize');
        requestAnimationFrame(() => { if (App.Editor) App.Editor.layout(); });
      });
    },

    /* ---------- Status bar widgets ---------- */
    bindStatusBar() {
      const on = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
      on('status-remote', () => this.toast('Remote window: local window (no remote)'));
      on('status-problems', () => { if (App.Terminal) { App.Terminal.openPanel('problems'); } });
      on('status-cursor', () => this.openPalette('line'));
      on('status-indent', (e) => {
        const sizes = [4, 2, 8, 3];
        const cur = App.Editor ? App.Editor.tabSize : 4;
        const next = sizes[(sizes.indexOf(cur) + 1) % sizes.length];
        if (App.Editor) {
          App.Editor.tabSize = next;
          if (App.Editor.editor) App.Editor.editor.updateOptions({ tabSize: next, insertSpaces: true });
        }
        e.currentTarget.textContent = 'Spaces: ' + next;
        this.toast('Indentation set to ' + next + ' spaces');
      });
      on('status-encoding', (e) => {
        const next = e.currentTarget.textContent.trim() === 'UTF-8' ? 'UTF-16 LE' : 'UTF-8';
        e.currentTarget.textContent = next;
        this.toast('Encoding changed to ' + next);
      });
      on('status-eol', (e) => {
        const next = e.currentTarget.textContent.trim() === 'CRLF' ? 'LF' : 'CRLF';
        e.currentTarget.textContent = next;
        this.toast('End of line sequence: ' + next);
      });
      on('status-language', (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        this.showContextMenu(r.left, r.top - 120, [
          { label: 'C', action: () => this.setLanguageLabel('C') },
          { label: 'Plain Text', action: () => this.setLanguageLabel('Plain Text') }
        ]);
      });
      on('status-copilot', () => this.toast('C/C++ IntelliSense ready'));
      on('status-win32', () => this.toast('C/C++ Configuration: Win32'));
      on('status-notifications', () => {
        const pop = document.getElementById('notifications-popup');
        if (pop) pop.classList.toggle('hidden');
      });
      on('btn-clear-notifications', () => {
        this.notifications = [];
        this.renderNotifications();
      });
    },

    setLanguageLabel(lang) {
      const label = document.getElementById('status-language-label');
      if (label) label.textContent = lang;
      if (App.Editor && App.Editor.editor && App.Editor.monaco) {
        const model = App.Editor.editor.getModel();
        if (model) App.Editor.monaco.editor.setModelLanguage(model, lang === 'C' ? 'c' : 'plaintext');
      }
      this.toast('Language mode: ' + lang);
    },

    /* ---------- Global keyboard shortcuts ---------- */
    bindKeyboard() {
      document.addEventListener('keydown', (e) => {
        const mod = e.ctrlKey || e.metaKey;
        if (e.key === 'F5') {
          e.preventDefault();
          if (App.Terminal) App.Terminal.runActive();
          return;
        }
        if (!mod) {
          if (e.key === 'F2') return; // handled by explorer tree
          return;
        }
        const key = e.key.toLowerCase();
        if (e.shiftKey && key === 'p') {
          e.preventDefault();
          this.openPalette('commands');
        } else if (key === 'p') {
          e.preventDefault();
          this.openPalette('files');
        } else if (key === 'g') {
          e.preventDefault();
          this.openPalette('line');
        } else if (key === 'b') {
          e.preventDefault();
          this.toggleSidebar();
        } else if (key === 'j') {
          e.preventDefault();
          if (App.Terminal) App.Terminal.togglePanel();
        } else if (key === '`') {
          e.preventDefault();
          if (App.Terminal) App.Terminal.togglePanel();
        } else if (key === 's') {
          e.preventDefault();
          if (App.Editor) App.Editor.saveActive();
        } else if (e.shiftKey && key === 'e') {
          e.preventDefault(); this.setView('explorer');
        } else if (e.shiftKey && key === 'f') {
          // Monaco find handles Ctrl+F; Ctrl+Shift+F opens Search view
          const tag = (e.target.tagName || '').toLowerCase();
          if (tag === 'input' || tag === 'textarea') return;
          e.preventDefault();
          this.setView('search');
          const si = document.getElementById('search-input');
          if (si) si.focus();
        } else if (e.shiftKey && key === 'g') {
          e.preventDefault(); this.setView('scm');
        } else if (e.shiftKey && key === 'd') {
          e.preventDefault(); this.setView('debug');
        } else if (e.shiftKey && key === 'x') {
          e.preventDefault(); this.setView('extensions');
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') this.closeMenus();
        if (e.altKey && e.key === 'ArrowLeft') {
          e.preventDefault();
          if (App.Editor) App.Editor.goBack();
        }
        if (e.altKey && e.key === 'ArrowRight') {
          e.preventDefault();
          if (App.Editor) App.Editor.goForward();
        }
      });
      document.addEventListener('click', (e) => {
        if (this.openMenuEl && !e.target.closest('#menu-dropdown') && !e.target.closest('.menubar-item')) this.closeMenus();
        if (!e.target.closest('#context-menu') && !e.target.closest('.tree-row')) {
          const cm = document.getElementById('context-menu');
          if (cm) cm.classList.add('hidden');
        }
        const pop = document.getElementById('notifications-popup');
        if (pop && !pop.classList.contains('hidden') && !e.target.closest('#notifications-popup') && !e.target.closest('#status-notifications')) {
          pop.classList.add('hidden');
        }
      });
    },

    bindTitleBar() {
      const on = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
      on('nav-back', () => App.Editor && App.Editor.goBack());
      on('nav-forward', () => App.Editor && App.Editor.goForward());
      on('command-center-btn', () => this.openPalette('files'));
      on('command-center-dropdown', () => this.openPalette('commands'));
      on('btn-command-code-icon', () => this.openPalette('commands'));
      on('btn-customize-layout', (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        this.showContextMenu(r.left, r.bottom + 4, [
          { label: 'Toggle Primary Side Bar (Ctrl+B)', action: () => this.toggleSidebar() },
          { label: 'Toggle Panel (Ctrl+J)', action: () => App.Terminal && App.Terminal.togglePanel() },
          { label: 'Toggle Minimap', action: () => App.Editor && App.Editor.toggleMinimap() }
        ]);
      });
      on('btn-toggle-sidebar', () => this.toggleSidebar());
      on('btn-toggle-panel', () => App.Terminal && App.Terminal.togglePanel());
      on('btn-toggle-secondary', () => App.Editor && App.Editor.toggleMinimap());
      on('btn-run-editor', () => App.Terminal && App.Terminal.runActive());
      on('btn-editor-settings', (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        this.showContextMenu(r.right - 220, r.bottom + 4, [
          { label: 'Toggle Minimap', action: () => App.Editor && App.Editor.toggleMinimap() },
          { label: 'Toggle Panel (Ctrl+J)', action: () => App.Terminal && App.Terminal.togglePanel() },
          { label: 'Toggle Primary Side Bar (Ctrl+B)', action: () => this.toggleSidebar() }
        ]);
      });
      on('btn-split-editor', () => { if (App.Explorer) App.Explorer.createEntry('file'); });
      on('btn-editor-more', (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        this.showContextMenu(r.right - 220, r.bottom + 4, [
          { label: 'Save', shortcut: 'Ctrl+S', action: () => App.Editor && App.Editor.saveActive() },
          { label: 'Close Editor', action: () => { const p = App.Editor && App.Editor.getActivePath(); if (p) App.Editor.closeFile(p); } },
          { sep: true },
          { label: 'Toggle Minimap', action: () => App.Editor && App.Editor.toggleMinimap() }
        ]);
      });
      on('activity-accounts', () => this.toast('Signed in as Guest (local account)'));
      on('activity-settings', (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        this.showContextMenu(r.right + 4, r.top - 140, [
          { label: 'Settings', action: () => this.toast('Settings (demo): editor font size 14, tab size from status bar') },
          { label: 'Extensions', action: () => this.setView('extensions') },
          { sep: true },
          { label: 'About', action: () => this.toast('Visual Studio Code Clone') }
        ]);
      });
    },

    bindActivityBar() {
      document.querySelectorAll('.activity-btn[data-view]').forEach(btn => {
        btn.addEventListener('click', () => {
          const view = btn.dataset.view;
          const sidebar = document.getElementById('sidebar');
          const wasActive = btn.classList.contains('active');
          const wasVisible = sidebar && !sidebar.classList.contains('collapsed');
          if (wasActive && wasVisible) {
            this.toggleSidebar(true);
          } else {
            this.setView(view);
          }
        });
      });
    },

    init() {
      this.bindMenus();
      this.bindTitleBar();
      this.bindActivityBar();
      this.bindStatusBar();
      this.bindPalette();
      this.bindTooltips();
      this.bindWindowControls();
      this.bindKeyboard();
      this.bindResizer(document.getElementById('sidebar-resizer'), 'vertical');
      this.bindResizer(document.getElementById('panel-resizer'), 'horizontal');
      this.renderNotifications();
    }
  };

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  App.Interactions = Interactions;
})();
