/* Integrated terminal panel + simulated gcc / C program runner */
(function () {
  const App = (window.VSCodeClone = window.VSCodeClone || {});

  const Terminal = {
    isOpen: false,
    isMaximized: false,
    activeTab: 'terminal',
    bannerShown: false,
    abortRequested: false,
    pendingResolver: null,
    commandHistory: [],
    historyIndex: -1,

    init() {
      const input = document.getElementById('terminal-input');
      const pane = document.getElementById('panel-terminal');
      if (input) {
        input.addEventListener('keydown', (e) => this.onInputKeydown(e));
      }
      if (pane) pane.addEventListener('click', () => { if (input) input.focus(); });
      document.querySelectorAll('.panel-tab').forEach(btn => {
        btn.addEventListener('click', () => this.switchTab(btn.dataset.panel));
      });
      const on = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
      on('btn-panel-close', () => this.closePanel());
      on('btn-panel-clear', () => this.clearOutput());
      on('btn-panel-new-terminal', () => {
        this.openPanel('terminal');
        this.appendLine('New terminal started (PowerShell 7.4.1)', 'terminal-line-dim');
        this.focusInput();
      });
      on('btn-panel-maximize', () => this.toggleMaximize());
    },

    focusInput() {
      const input = document.getElementById('terminal-input');
      if (input) input.focus();
    },

    togglePanel(force) {
      if (force === true) this.openPanel(this.activeTab);
      else if (force === false) this.closePanel();
      else if (this.isOpen) this.closePanel();
      else this.openPanel(this.activeTab);
    },

    openPanel(tab) {
      this.isOpen = true;
      const panel = document.getElementById('bottom-panel');
      const resizer = document.getElementById('panel-resizer');
      if (panel) panel.classList.remove('hidden');
      if (resizer) resizer.classList.remove('hidden');
      this.switchTab(tab || this.activeTab);
      if (!this.bannerShown) {
        this.bannerShown = true;
        this.appendLine('Windows PowerShell');
        this.appendLine('Copyright (C) Microsoft Corporation. All rights reserved.');
        this.appendLine('');
        this.appendLine('Install the latest PowerShell for new features and improvements! https://aka.ms/PSWindows');
        this.appendLine('');
      }
      if (App.Editor) App.Editor.layout();
      this.focusInput();
    },

    closePanel() {
      this.isOpen = false;
      const panel = document.getElementById('bottom-panel');
      const resizer = document.getElementById('panel-resizer');
      if (panel) panel.classList.add('hidden');
      if (resizer) resizer.classList.add('hidden');
      if (App.Editor) App.Editor.layout();
    },

    toggleMaximize() {
      this.isMaximized = !this.isMaximized;
      const panel = document.getElementById('bottom-panel');
      if (panel) panel.classList.toggle('maximized', this.isMaximized);
      if (App.Editor) App.Editor.layout();
    },

    switchTab(tab) {
      this.activeTab = tab;
      document.querySelectorAll('.panel-tab').forEach(b => b.classList.toggle('active', b.dataset.panel === tab));
      ['problems', 'output', 'debug', 'terminal', 'ports'].forEach(name => {
        const pane = document.getElementById('panel-' + (name === 'debug' ? 'debug-console' : name));
        if (pane) pane.classList.toggle('hidden', name !== tab);
      });
      if (tab === 'terminal') this.focusInput();
    },

    appendLine(text, cls) {
      const out = document.getElementById('terminal-output');
      if (!out) return;
      const div = document.createElement('div');
      if (cls) div.className = cls;
      div.textContent = text;
      out.appendChild(div);
      out.scrollTop = out.scrollHeight;
      const pane = document.getElementById('panel-terminal');
      if (pane) pane.scrollTop = pane.scrollHeight;
    },

    appendInlineText(text) {
      const out = document.getElementById('terminal-output');
      if (!out) return;
      const last = out.lastElementChild;
      if (last && !text.startsWith('\n')) {
        last.textContent += text;
      } else {
        const div = document.createElement('div');
        div.textContent = text;
        out.appendChild(div);
      }
      const pane = document.getElementById('panel-terminal');
      if (pane) pane.scrollTop = pane.scrollHeight;
    },

    logOutput(text) {
      const el = document.getElementById('panel-output');
      if (!el) return;
      const div = document.createElement('div');
      div.textContent = text;
      el.appendChild(div);
      el.scrollTop = el.scrollHeight;
    },

    clearOutput() {
      const out = document.getElementById('terminal-output');
      if (out) out.innerHTML = '';
    },

    renderProblems(issues, filePath) {
      const pane = document.getElementById('panel-problems');
      const badge = document.getElementById('problems-badge');
      if (!pane) return;
      const count = issues ? issues.length : 0;
      if (badge) {
        badge.textContent = String(count);
        badge.classList.toggle('hidden', count === 0);
      }
      if (!issues || !issues.length) {
        pane.innerHTML = '<div class="panel-empty-msg">No problems have been detected in the workspace.</div>';
        return;
      }
      const name = filePath ? filePath.split('/').pop() : '1.c';
      pane.innerHTML = issues.map(i =>
        '<div class="problem-row" data-line="' + i.line + '">' +
        '<span style="color:' + (i.severity >= 8 ? '#f48771' : '#e2c08d') + '">' + (i.severity >= 8 ? '&#10005;' : '&#9650;') + '</span>' +
        '<span>' + escapeHtml(i.message) + '</span>' +
        '<span style="color:#8c8c8c">' + escapeHtml(name) + ' [' + i.line + ']</span></div>'
      ).join('');
      pane.querySelectorAll('.problem-row').forEach(row => {
        row.addEventListener('click', () => {
          if (App.Editor && App.Editor.goToLine) App.Editor.goToLine(parseInt(row.dataset.line, 10), 1);
        });
      });
    },

    readLineFromTerminal() {
      this.openPanel('terminal');
      this.focusInput();
      return new Promise(resolve => {
        this.pendingResolver = resolve;
      });
    },

    onInputKeydown(e) {
      const input = e.target;
      if (e.key === 'Enter') {
        const value = input.value;
        this.appendLine('PS C:\\c-practical> ' + value);
        input.value = '';
        if (this.pendingResolver) {
          const resolve = this.pendingResolver;
          this.pendingResolver = null;
          resolve(value);
          return;
        }
        if (value.trim()) {
          this.commandHistory.push(value);
          this.historyIndex = this.commandHistory.length;
          this.executeCommand(value.trim());
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (this.historyIndex > 0) {
          this.historyIndex--;
          input.value = this.commandHistory[this.historyIndex] || '';
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (this.historyIndex < this.commandHistory.length) {
          this.historyIndex++;
          input.value = this.commandHistory[this.historyIndex] || '';
        }
      } else if (e.key === 'l' && e.ctrlKey) {
        e.preventDefault();
        this.clearOutput();
      }
    },

    resolveFileArg(arg) {
      const ALIASES = { '1.c': 'half-diamond.c', 'untitled.c': 'new-program.c' };
      if (!arg) {
        const active = App.Editor ? App.Editor.getActivePath() : null;
        return active || 'c-practical/half-diamond.c';
      }
      let clean = arg.replace(/^\.\//, '');
      if (ALIASES[clean]) clean = ALIASES[clean];
      const files = App.Explorer ? App.Explorer.flattenFiles() : [];
      const byName = files.find(f => f.name === clean);
      if (byName) return byName.path;
      if (App.Explorer && App.Explorer.findNode('c-practical/' + clean)) return 'c-practical/' + clean;
      return 'c-practical/' + clean.split('/').pop();
    },

    executeCommand(raw) {
      const parts = raw.split(/\s+/).filter(Boolean);
      const cmd = (parts[0] || '').toLowerCase();
      const args = parts.slice(1);
      switch (cmd) {
        case 'help':
          this.appendLine('Available commands: help, dir/ls, cat/type <file>, echo <text>, gcc <file>, run, ./a.out, ./1.exe, clear/cls, pwd, whoami, exit', 'terminal-line-info');
          break;
        case 'clear':
        case 'cls':
          this.clearOutput();
          break;
        case 'pwd':
          this.appendLine('C:\\c-practical');
          break;
        case 'whoami':
          this.appendLine('WIN32\\user');
          break;
        case 'hostname':
          this.appendLine('DESKTOP-VSCODE');
          break;
        case 'date':
          this.appendLine(new Date().toString());
          break;
        case 'echo':
          this.appendLine(args.join(' '));
          break;
        case 'dir':
        case 'ls': {
          const files = App.Explorer ? App.Explorer.flattenFiles() : [];
          this.appendLine(' Directory: C:\\c-practical', 'terminal-line-dim');
          this.appendLine('');
          this.appendLine('Mode                 LastWriteTime         Length Name', 'terminal-line-dim');
          this.appendLine('----                 -------------         ------ ----');
          files.forEach(f => this.appendLine('a----ed        ' + new Date().toLocaleString() + '            ' + this.getCode(f.path).length + ' ' + f.name));
          break;
        }
        case 'cat':
        case 'type': {
          const path = this.resolveFileArg(args[0]);
          const code = this.getCode(path);
          if (code === null) this.appendLine('Get-Content : Cannot find path ' + (args[0] || '') + ' because it does not exist.', 'terminal-line-err');
          else code.split('\n').forEach(l => this.appendLine(l));
          break;
        }
        case 'code': {
          const path = this.resolveFileArg(args[0]);
          if (App.Editor) App.Editor.openFile(path);
          break;
        }
        case 'gcc': {
          const path = this.resolveFileArg(args.filter(a => !a.startsWith('-'))[0]);
          this.compileAndReport(path);
          break;
        }
        case 'run':
          this.runActive();
          break;
        case 'exit':
          this.closePanel();
          break;
        default:
          if (cmd.startsWith('./') || cmd.endsWith('.exe') || cmd === 'a.out') {
            this.runActive();
          } else {
            this.appendLine(cmd + " : The term '" + cmd + "' is not recognized as the name of a cmdlet, function, script file, or operable program.", 'terminal-line-err');
            this.appendLine("Type 'help' to see available commands.", 'terminal-line-dim');
          }
      }
    },

    getCode(path) {
      if (!path || !App.Explorer) return null;
      const node = App.Explorer.findNode(path);
      if (!node || node.type !== 'file') return null;
      return App.Explorer.getContent(path);
    },

    compileC(code, filename) {
      const issues = App.Editor && App.Editor.checkCSyntax ? App.Editor.checkCSyntax(code, filename) : [];
      return { ok: issues.length === 0, issues };
    },

    compileAndReport(path) {
      const code = this.getCode(path);
      if (code === null) {
        this.appendLine('gcc: error: ' + path.split('/').pop() + ': No such file or directory', 'terminal-line-err');
        return false;
      }
      const { ok, issues } = this.compileC(code, path);
      const name = path.split('/').pop();
      if (!ok) {
        issues.forEach(i => this.appendLine(name + ':' + i.line + ': error: ' + i.message, 'terminal-line-err'));
        this.appendLine('gcc: compilation failed.', 'terminal-line-err');
        return false;
      }
      this.appendLine('> gcc ' + name + ' -o ' + name.replace(/\.c$/i, '.exe'), 'terminal-line-dim');
      this.appendLine('Compilation succeeded (gcc simulator).', 'terminal-line-ok');
      this.logOutput('[Build] gcc compiled ' + name + ' successfully.');
      return true;
    },

    async runActive() {
      const path = (App.Editor && App.Editor.getActivePath()) || 'c-practical/half-diamond.c';
      const code = this.getCode(path);
      if (code === null) {
        this.appendLine('No active C file to run.', 'terminal-line-err');
        return 1;
      }
      this.openPanel('terminal');
      if (!this.compileAndReport(path)) return 1;
      return this.runCInterpreter(code);
    },

    async runCInterpreter(code) {
      this.abortRequested = false;
      const isDiamond = /half diamond/i.test(code) && /scanf\s*\(\s*"%d"/.test(code);
      if (isDiamond) {
        this.appendInlineText('Enter number of rows for half diamond: ');
        const input = await this.readLineFromTerminal();
        this.appendLine(input);
        const n = parseInt(String(input).trim(), 10);
        if (Number.isNaN(n) || n <= 0 || !/^-?\d+$/.test(String(input).trim())) {
          this.appendLine('Invalid input.');
          this.appendLine('', 'terminal-line-dim');
          this.appendLine('Process finished with exit code 1', 'terminal-line-dim');
          return 1;
        }
        const rows = [];
        const buildRow = (i) => {
          let s = ' '.repeat(Math.max(0, n - i));
          for (let j = 1; j <= i; j++) s += j + ' ';
          for (let j = i - 1; j >= 1; j--) s += j + ' ';
          return s;
        };
        for (let i = 1; i <= n; i++) rows.push(buildRow(i));
        for (let i = n - 1; i >= 1; i--) rows.push(buildRow(i));
        rows.forEach(r => this.appendLine(r));
        this.appendLine('Process finished with exit code 0', 'terminal-line-dim');
        return 0;
      }

      // Generic fallback: print printf string literals in order
      const litRe = /printf\s*\(\s*"((?:[^"\\]|\\.)*)"/g;
      let m;
      let printed = false;
      while ((m = litRe.exec(code)) !== null) {
        const text = m[1].replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\"/g, '"').replace(/\\\\/g, '\\');
        text.split('\n').forEach(part => { this.appendLine(part); printed = true; });
      }
      if (!printed) this.appendLine('(program produced no output)', 'terminal-line-dim');
      this.appendLine('Process finished with exit code 0', 'terminal-line-dim');
      return 0;
    }
  };

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  App.Terminal = Terminal;
})();
