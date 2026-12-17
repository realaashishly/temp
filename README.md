# VS Code Clone with C Practicals

A browser-based replica of the Visual Studio Code desktop interface — title bar,
activity bar, Explorer sidebar, tab bar with breadcrumbs, Monaco editor with
custom C syntax theme, integrated terminal panel, and status bar — preloaded
with **15 complete C practical programs** (patterns, arrays, matrices, strings,
recursion, pointers, structs/unions, dynamic memory, file handling, linked
lists, bitwise operations, and macros/enum/typedef/command-line arguments).

## Run it

Monaco loads from CDN, so serve the folder over HTTP (don't open via `file://`):

```bash
python -m http.server 8091
```

Then open <http://localhost:8091> in Chrome/Edge/Firefox.

Try:
- **F5** or the Run button in the tab bar — compile & run the active C program in the integrated terminal (e.g. enter `5` for the half-diamond)
- **Ctrl+P** — quick file open · **Ctrl+Shift+P** — command palette · **Ctrl+G** — go to line
- **Ctrl+B** — toggle sidebar · **Ctrl+J** / **Ctrl+`` ` ``** — toggle terminal panel
- Explorer: create/rename/delete files and folders (F2 / Delete), right-click for context menu

## Structure

```
vscode-clone/
├── index.html
├── css/            style.css · editor.css · components.css
├── js/             app.js · editor.js · explorer.js · terminal.js · interactions.js
├── assets/icons/   vscode.svg · c-file.svg · avatar.svg
└── practicals/     standalone copies of all 15 C programs (1.c … 15.c equivalents)
```

## Practical files

| File | Topic |
|---|---|
| `half-diamond.c` | Number diamond pattern |
| `alphabet-pyramid.c` | Alphabet pyramid |
| `number-triangles.c` | Left / right / downward triangles |
| `heart-pattern.c` | Heart using `*` |
| `prime-armstrong-palindrome.c` | Menu-driven number checks (switch-case) |
| `array-and-matrix.c` | Largest/smallest, sort, 3×3 matrix add & multiply |
| `string-operations.c` | Palindrome, vowels/consonants/words, reverse (no `<string.h>`) |
| `factorial-fibonacci.c` | Iteration + recursion |
| `swap-and-pointers.c` | Call by value vs reference, pointer arithmetic |
| `employee-struct.c` | Struct employees, highest salary, struct vs union |
| `dynamic-memory.c` | `malloc`/`calloc`/`realloc`, sum & average |
| `file-handling.c` | Create/write/read a text file, count chars/words/lines |
| `linked-list.c` | Singly linked list insert/delete/display |
| `bitwise-operations.c` | Even/odd, set bits, XOR swap |
| `macros-and-cmdline.c` | Macros, enum, typedef, command-line arguments |

Compile any standalone file with gcc, e.g.:

```bash
gcc practicals/prime-armstrong-palindrome.c -o prime && ./prime
gcc practicals/macros-and-cmdline.c -o macros && ./macros 12 30
```

Plain HTML/CSS/vanilla JavaScript + Monaco Editor (`vs-dark` based custom
theme). No frameworks. Workspace state persists in browser `localStorage`.
