/* Explorer model, tree rendering, file operations, outline/timeline */
(function () {
  const App = (window.VSCodeClone = window.VSCodeClone || {});

  const INITIAL_C_CODE = `#include <stdio.h>

int main(void) {
    int n, i, j, space;
    printf("Enter number of rows for half diamond: ");
    if (scanf("%d", &n) != 1 || n <= 0) {
        printf("Invalid input.\\n");
        return 1;
    }
    for (i = 1; i <= n; i++) {
        for (space = 1; space <= n - i; space++) printf(" ");
        for (j = 1; j <= i; j++) printf("%d ", j);
        for (j = i - 1; j >= 1; j--) printf("%d ", j);
        printf("\\n");
    }
    for (i = n - 1; i >= 1; i--) {
        for (space = 1; space <= n - i; space++) printf(" ");
        for (j = 1; j <= i; j++) printf("%d ", j);
        for (j = i - 1; j >= 1; j--) printf("%d ", j);
        printf("\\n");
    }
    return 0;
}`;

  const PRACTICALS = [
    { name: 'alphabet-pyramid.c', content: `#include <stdio.h>

int main(void) {
    int n, i, j;
    char ch;
    printf("Enter number of rows for alphabet pyramid: ");
    if (scanf("%d", &n) != 1 || n <= 0) { printf("Invalid input.\\n"); return 1; }
    for (i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) printf("  ");
        ch = 'A';
        for (j = 1; j <= i; j++) printf("%c ", ch++);
        printf("\\n");
    }
    return 0;
}` },
    { name: 'left-triangle.c', content: `#include <stdio.h>

int main(void) {
    int n, i, j;
    printf("Enter number of rows: ");
    if (scanf("%d", &n) != 1 || n <= 0) { printf("Invalid input.\\n"); return 1; }
    for (i = 1; i <= n; i++) {
        for (j = 1; j <= i; j++) printf("%d ", j);
        printf("\\n");
    }
    return 0;
}` },
    { name: 'right-triangle.c', content: `#include <stdio.h>

int main(void) {
    int n, i, j;
    printf("Enter number of rows: ");
    if (scanf("%d", &n) != 1 || n <= 0) { printf("Invalid input.\\n"); return 1; }
    for (i = 1; i <= n; i++) {
        for (j = 1; j <= n - i; j++) printf("  ");
        for (j = 1; j <= i; j++) printf("%d ", j);
        printf("\\n");
    }
    return 0;
}` },
    { name: 'downward-triangle.c', content: `#include <stdio.h>

int main(void) {
    int n, i, j;
    printf("Enter number of rows: ");
    if (scanf("%d", &n) != 1 || n <= 0) { printf("Invalid input.\\n"); return 1; }
    for (i = n; i >= 1; i--) {
        for (j = 1; j <= i; j++) printf("%d ", j);
        printf("\\n");
    }
    return 0;
}` },
    { name: 'heart-pattern.c', content: `#include <stdio.h>

int main(void) {
    double x, y;
    for (y = 1.4; y > -1.4; y -= 0.1) {
        for (x = -1.5; x < 1.5; x += 0.05) {
            double a = x * x + y * y - 1.0;
            if (a * a * a - x * x * y * y * y <= 0.0)
                putchar('*');
            else
                putchar(' ');
        }
        putchar('\\n');
    }
    return 0;
}` },
    { name: 'prime-armstrong-palindrome.c', content: `#include <stdio.h>

int isPrime(int n) {
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0) return 0;
    return 1;
}
int digitCount(int n) {
    int c = 0;
    if (n == 0) return 1;
    while (n > 0) { c++; n /= 10; }
    return c;
}
int ipow(int base, int exp) {
    int r = 1;
    while (exp-- > 0) r *= base;
    return r;
}
int isArmstrong(int n) {
    if (n < 0) return 0;
    int d = digitCount(n), sum = 0, t = n;
    while (t > 0) { sum += ipow(t % 10, d); t /= 10; }
    return sum == n;
}
int isPalindromeNum(int n) {
    if (n < 0) return 0;
    int rev = 0, t = n;
    while (t > 0) { rev = rev * 10 + t % 10; t /= 10; }
    return rev == n;
}
int main(void) {
    int choice, n;
    for (;;) {
        printf("\\n--- Number Menu ---\\n");
        printf("1. Check Prime\\n2. Check Armstrong\\n3. Check Palindrome\\n0. Exit\\n");
        printf("Enter your choice: ");
        if (scanf("%d", &choice) != 1) { printf("Invalid input.\\n"); return 1; }
        if (choice == 0) break;
        printf("Enter a number: ");
        if (scanf("%d", &n) != 1) { printf("Invalid input.\\n"); return 1; }
        switch (choice) {
            case 1: printf("%d is %sprime.\\n", n, isPrime(n) ? "" : "not "); break;
            case 2: printf("%d is %san Armstrong number.\\n", n, isArmstrong(n) ? "" : "not "); break;
            case 3: printf("%d is %sa palindrome.\\n", n, isPalindromeNum(n) ? "" : "not "); break;
            default: printf("Invalid choice.\\n"); break;
        }
    }
    return 0;
}` },
    { name: 'array-largest-smallest.c', content: `#include <stdio.h>

int main(void) {
    int n, i, j, temp, largest, smallest;
    int a[100];
    printf("Enter number of elements: ");
    if (scanf("%d", &n) != 1 || n <= 0 || n > 100) { printf("Invalid input.\\n"); return 1; }
    printf("Enter %d elements:\\n", n);
    for (i = 0; i < n; i++) scanf("%d", &a[i]);

    largest = smallest = a[0];
    for (i = 1; i < n; i++) {
        if (a[i] > largest) largest = a[i];
        if (a[i] < smallest) smallest = a[i];
    }
    printf("Largest element: %d\\n", largest);
    printf("Smallest element: %d\\n", smallest);

    for (i = 0; i < n - 1; i++)
        for (j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) { temp = a[j]; a[j] = a[j + 1]; a[j + 1] = temp; }
    printf("Sorted array in ascending order: ");
    for (i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}` },
    { name: 'matrix-addition.c', content: `#include <stdio.h>

int main(void) {
    int A[3][3], B[3][3], C[3][3], i, j;
    printf("Enter 3x3 matrix A:\\n");
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) scanf("%d", &A[i][j]);
    printf("Enter 3x3 matrix B:\\n");
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) scanf("%d", &B[i][j]);

    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) C[i][j] = A[i][j] + B[i][j];

    printf("\\nMatrix Addition (A + B):\\n");
    for (i = 0; i < 3; i++) { for (j = 0; j < 3; j++) printf("%d ", C[i][j]); printf("\\n"); }
    return 0;
}` },
    { name: 'matrix-multiplication.c', content: `#include <stdio.h>

int main(void) {
    int A[3][3], B[3][3], P[3][3], i, j, k;
    printf("Enter 3x3 matrix A:\\n");
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) scanf("%d", &A[i][j]);
    printf("Enter 3x3 matrix B:\\n");
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) scanf("%d", &B[i][j]);

    for (i = 0; i < 3; i++)
        for (j = 0; j < 3; j++) {
            P[i][j] = 0;
            for (k = 0; k < 3; k++) P[i][j] += A[i][k] * B[k][j];
        }
    printf("\\nMatrix Multiplication (A x B):\\n");
    for (i = 0; i < 3; i++) { for (j = 0; j < 3; j++) printf("%d ", P[i][j]); printf("\\n"); }
    return 0;
}` },
    { name: 'string-operations.c', content: `#include <stdio.h>

int main(void) {
    char s[200];
    int i, len = 0;
    printf("Enter a string: ");
    if (fgets(s, sizeof(s), stdin) == NULL) return 1;
    while (s[len] != '\\0' && s[len] != '\\n') len++;
    s[len] = '\\0';

    printf("Length = %d\\n", len);

    int pal = 1;
    for (i = 0; i < len / 2; i++)
        if (s[i] != s[len - 1 - i]) pal = 0;
    printf("Palindrome: %s\\n", pal ? "Yes" : "No");

    int vowels = 0, consonants = 0, words = 0, inWord = 0;
    for (i = 0; i < len; i++) {
        char c = s[i];
        if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) {
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u' ||
                c == 'A' || c == 'E' || c == 'I' || c == 'O' || c == 'U') vowels++;
            else consonants++;
        }
        if (c != ' ' && c != '\\t') { if (!inWord) { words++; inWord = 1; } }
        else inWord = 0;
    }
    printf("Vowels = %d, Consonants = %d, Words = %d\\n", vowels, consonants, words);

    printf("Reversed string: ");
    for (i = len - 1; i >= 0; i--) putchar(s[i]);
    printf("\\n");
    return 0;
}` },
    { name: 'factorial.c', content: `#include <stdio.h>

long long factIter(int n) {
    long long r = 1;
    for (int i = 2; i <= n; i++) r *= i;
    return r;
}
long long factRec(int n) { return n <= 1 ? 1 : n * factRec(n - 1); }

int main(void) {
    int n;
    printf("Enter a number: ");
    if (scanf("%d", &n) != 1 || n < 0) { printf("Invalid input.\\n"); return 1; }
    if (n > 20) { printf("Number too large (max 20 for exact factorial in long long).\\n"); return 1; }
    printf("Factorial (iterative)  = %lld\\n", factIter(n));
    printf("Factorial (recursive)  = %lld\\n", factRec(n));
    return 0;
}` },
    { name: 'fibonacci.c', content: `#include <stdio.h>

void printFibIter(int terms) {
    long long a = 0, b = 1;
    printf("Fibonacci (iterative): ");
    for (int i = 0; i < terms; i++) { printf("%lld ", a); long long t = a + b; a = b; b = t; }
    printf("\\n");
}
void printFibRec(long long a, long long b, int count) {
    if (count == 0) return;
    printf("%lld ", a);
    printFibRec(b, a + b, count - 1);
}
long long fibRec(int n) { return n <= 1 ? n : fibRec(n - 1) + fibRec(n - 2); }

int main(void) {
    int n;
    printf("Enter number of terms: ");
    if (scanf("%d", &n) != 1 || n <= 0) { printf("Invalid input.\\n"); return 1; }
    if (n > 25) { printf("Number too large (max 25).\\n"); return 1; }
    printFibIter(n);
    printf("Fibonacci (recursive print): ");
    printFibRec(0, 1, n);
    printf("\\n");
    printf("Fibonacci term F(%d) by recursion = %lld\\n", n - 1, fibRec(n - 1));
    return 0;
}` },
    { name: 'swap-and-pointers.c', content: `#include <stdio.h>

void swapByValue(int a, int b) {
    int t = a; a = b; b = t;
    printf("Inside call by value: a = %d, b = %d (outside values unchanged)\\n", a, b);
}
void swapByReference(int *a, int *b) {
    int t = *a; *a = *b; *b = t;
}
int main(void) {
    int a = 10, b = 20;
    printf("Before: a = %d, b = %d\\n", a, b);
    swapByValue(a, b);
    printf("After call by value: a = %d, b = %d\\n", a, b);
    swapByReference(&a, &b);
    printf("After call by reference: a = %d, b = %d\\n", a, b);

    int arr[] = {10, 20, 30, 40, 50};
    int *p = arr;
    printf("\\nArray elements using pointer arithmetic:\\n");
    for (int i = 0; i < 5; i++) printf("*(p + %d) = %d\\n", i, *(p + i));
    printf("Traversing with pointer increment:\\n");
    for (int i = 0; i < 5; i++) { printf("%d ", *p); p++; }
    printf("\\n");
    return 0;
}` },
    { name: 'employee-struct.c', content: `#include <stdio.h>

typedef struct {
    int id;
    char name[30];
    float salary;
} Employee;

union Demo {
    int i;
    float f;
    char c;
};

int main(void) {
    int n, i;
    printf("Enter number of employees: ");
    if (scanf("%d", &n) != 1 || n <= 0 || n > 100) { printf("Invalid input.\\n"); return 1; }
    Employee emp[100];
    for (i = 0; i < n; i++) {
        printf("Enter id, name and salary for employee %d: ", i + 1);
        if (scanf("%d %s %f", &emp[i].id, emp[i].name, &emp[i].salary) != 3) {
            printf("Invalid input.\\n");
            return 1;
        }
    }
    int maxIdx = 0;
    for (i = 1; i < n; i++)
        if (emp[i].salary > emp[maxIdx].salary) maxIdx = i;
    printf("\\nEmployee with highest salary:\\n");
    printf("ID: %d, Name: %s, Salary: %.2f\\n", emp[maxIdx].id, emp[maxIdx].name, emp[maxIdx].salary);

    printf("\\n--- Struct vs Union ---\\n");
    printf("Size of struct Employee = %zu bytes\\n", sizeof(Employee));
    printf("Size of union Demo = %zu bytes\\n", sizeof(union Demo));
    union Demo u;
    u.i = 65;
    printf("union: u.i = %d, u.c = %c (same memory is shared)\\n", u.i, u.c);
    u.f = 3.14f;
    printf("union: after u.f = 3.14, u.f = %.2f (u.i now reinterprets the same bytes)\\n", u.f);
    printf("Note: struct keeps separate memory for every member; all union members share one memory block.\\n");
    return 0;
}` },
    { name: 'dynamic-memory.c', content: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, i;
    long sum = 0;
    printf("Enter number of integers (malloc): ");
    if (scanf("%d", &n) != 1 || n <= 0) { printf("Invalid input.\\n"); return 1; }
    int *a = (int *)malloc(n * sizeof(int));
    if (a == NULL) { printf("malloc failed.\\n"); return 1; }
    printf("Enter %d integers:\\n", n);
    for (i = 0; i < n; i++) { scanf("%d", &a[i]); sum += a[i]; }
    printf("malloc block: sum = %ld, average = %.2f\\n", sum, (double)sum / n);

    int m;
    printf("\\nEnter number of integers (calloc): ");
    if (scanf("%d", &m) != 1 || m <= 0) { free(a); printf("Invalid input.\\n"); return 1; }
    int *b = (int *)calloc(m, sizeof(int));
    if (b == NULL) { free(a); printf("calloc failed.\\n"); return 1; }
    printf("calloc block is zero-initialized: ");
    for (i = 0; i < m; i++) printf("%d ", b[i]);
    printf("\\nEnter %d integers:\\n", m);
    long sumB = 0;
    for (i = 0; i < m; i++) { scanf("%d", &b[i]); sumB += b[i]; }
    printf("calloc block: sum = %ld, average = %.2f\\n", sumB, (double)sumB / m);

    int newN;
    printf("\\nEnter new size for the malloc block (realloc): ");
    if (scanf("%d", &newN) != 1 || newN <= 0) { free(a); free(b); printf("Invalid input.\\n"); return 1; }
    int *tmp = (int *)realloc(a, newN * sizeof(int));
    if (tmp == NULL) { free(a); free(b); printf("realloc failed.\\n"); return 1; }
    a = tmp;
    if (newN > n) {
        printf("Enter %d more integers:\\n", newN - n);
        for (i = n; i < newN; i++) scanf("%d", &a[i]);
    }
    long sum2 = 0;
    for (i = 0; i < newN; i++) sum2 += a[i];
    printf("After realloc (%d elements): sum = %ld, average = %.2f\\n", newN, sum2, (double)sum2 / newN);
    printf("Elements: ");
    for (i = 0; i < newN; i++) printf("%d ", a[i]);
    printf("\\n");

    free(a);
    free(b);
    printf("Memory freed successfully.\\n");
    return 0;
}` },
    { name: 'file-handling.c', content: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("practical.txt", "w");
    if (fp == NULL) { printf("Could not create file.\\n"); return 1; }
    fputs("Hello from C file handling.\\n", fp);
    fputs("This is line two of the file.\\n", fp);
    fputs("Counting characters words and lines.\\n", fp);
    fclose(fp);

    fp = fopen("practical.txt", "r");
    if (fp == NULL) { printf("Could not open file for reading.\\n"); return 1; }
    printf("File contents:\\n");
    int ch, chars = 0, words = 0, lines = 0, inWord = 0;
    while ((ch = fgetc(fp)) != EOF) {
        putchar(ch);
        chars++;
        if (ch == '\\n') lines++;
        if (ch == ' ' || ch == '\\n' || ch == '\\t') inWord = 0;
        else if (!inWord) { words++; inWord = 1; }
    }
    fclose(fp);
    printf("\\nCharacters = %d, Words = %d, Lines = %d\\n", chars, words, lines);
    return 0;
}` },
    { name: 'linked-list.c', content: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

void display(Node *head) {
    if (head == NULL) { printf("List is empty.\\n"); return; }
    printf("List: ");
    for (Node *t = head; t != NULL; t = t->next) printf("%d -> ", t->data);
    printf("NULL\\n");
}
Node *insertBegin(Node *head, int value) {
    Node *n = (Node *)malloc(sizeof(Node));
    if (n == NULL) { printf("Memory allocation failed.\\n"); return head; }
    n->data = value; n->next = head;
    return n;
}
Node *insertEnd(Node *head, int value) {
    Node *n = (Node *)malloc(sizeof(Node));
    if (n == NULL) { printf("Memory allocation failed.\\n"); return head; }
    n->data = value; n->next = NULL;
    if (head == NULL) return n;
    Node *t = head;
    while (t->next != NULL) t = t->next;
    t->next = n;
    return head;
}
Node *deleteNode(Node *head, int value) {
    Node *prev = NULL, *cur = head;
    while (cur != NULL && cur->data != value) { prev = cur; cur = cur->next; }
    if (cur == NULL) { printf("Value %d not found.\\n", value); return head; }
    if (prev == NULL) head = cur->next; else prev->next = cur->next;
    free(cur);
    printf("Deleted %d.\\n", value);
    return head;
}
int main(void) {
    Node *head = NULL;
    int choice, value;
    for (;;) {
        printf("\\n1. Insert at beginning\\n2. Insert at end\\n3. Delete a node\\n4. Display list\\n0. Exit\\n");
        printf("Enter your choice: ");
        if (scanf("%d", &choice) != 1) { printf("Invalid input.\\n"); return 1; }
        if (choice == 0) break;
        switch (choice) {
            case 1:
                printf("Enter value: "); scanf("%d", &value);
                head = insertBegin(head, value); break;
            case 2:
                printf("Enter value: "); scanf("%d", &value);
                head = insertEnd(head, value); break;
            case 3:
                printf("Enter value to delete: "); scanf("%d", &value);
                head = deleteNode(head, value); break;
            case 4:
                display(head); break;
            default:
                printf("Invalid choice.\\n"); break;
        }
    }
    while (head != NULL) { Node *t = head; head = head->next; free(t); }
    return 0;
}` },
    { name: 'bitwise-operations.c', content: `#include <stdio.h>

int main(void) {
    int n;
    printf("Enter a number: ");
    if (scanf("%d", &n) != 1) { printf("Invalid input.\\n"); return 1; }
    printf("%d is %s (bitwise check: n & 1 = %d)\\n", n, ((n & 1) == 0) ? "even" : "odd", n & 1);

    if (n < 0) printf("Set bits counted on the unsigned value of %d (two's complement).\\n", n);
    int count = 0;
    unsigned int t = (unsigned int)n;
    while (t > 0) { count += (t & 1u); t >>= 1; }
    printf("Number of set bits in %d = %d\\n", n, count);

    int a, b;
    printf("Enter two numbers to swap: ");
    if (scanf("%d %d", &a, &b) != 2) { printf("Invalid input.\\n"); return 1; }
    printf("Before swap: a = %d, b = %d\\n", a, b);
    a ^= b;
    b ^= a;
    a ^= b;
    printf("After swap without temporary variable: a = %d, b = %d\\n", a, b);
    return 0;
}` },
    { name: 'macros-and-cmdline.c', content: `#include <stdio.h>
#include <stdlib.h>

#define PI 3.14159
#define AREA(r) (PI * (r) * (r))
#define MAX(a, b) ((a) > (b) ? (a) : (b))

enum Days { MONDAY = 1, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY };

typedef struct {
    int id;
    char name[20];
} Student;

int main(int argc, char *argv[]) {
    double radius = 7.0;
    printf("Area of circle (radius %.2f) using macro = %.3f\\n", radius, AREA(radius));
    printf("Maximum of 10 and 25 using macro = %d\\n", MAX(10, 25));

    printf("Days of the week: ");
    for (int d = MONDAY; d <= SUNDAY; d++) printf("%d ", d);
    printf("\\n");

    Student s = {101, "Aashish"};
    printf("Student (typedef struct): id = %d, name = %s\\n", s.id, s.name);

    if (argc != 3) {
        printf("Usage: %s <number1> <number2>\\n", argv[0]);
        return 1;
    }
    int x = atoi(argv[1]);
    int y = atoi(argv[2]);
    printf("Sum of %d and %d (command-line arguments) = %d\\n", x, y, x + y);
    return 0;
}` }
  ];

  const STORAGE_KEY = 'vscodeClone.v1';

  function seedTree() {
    return {
      name: 'c-practical',
      type: 'folder',
      children: [
        { name: 'half-diamond.c', type: 'file', content: INITIAL_C_CODE },
        ...PRACTICALS.map(p => ({ name: p.name, type: 'file', content: p.content }))
      ]
    };
  }

  const Explorer = {
    INITIAL_C_CODE,
    practicals: PRACTICALS,
    root: null,
    savedContents: {},
    expanded: new Set(['c-practical']),
    selectedPath: 'c-practical/half-diamond.c',
    timeline: [],
    treeEl: null,

    init() {
      this.treeEl = document.getElementById('explorer-tree');
      this.load();
      this.renderTree();
      this.renderTimeline();
      this.bindToolbar();
      this.bindAccordions();
    },

    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const data = JSON.parse(raw);
          this.root = data.root || seedTree();
          this.savedContents = data.savedContents || {};
          this.timeline = data.timeline || [];
          (data.expanded || []).forEach(p => this.expanded.add(p));
          this.selectedPath = data.selectedPath || this.selectedPath;
        }
      } catch (e) { /* fall through to seed */ }
      if (!this.root) {
        this.root = seedTree();
        this.savedContents = { 'c-practical/half-diamond.c': INITIAL_C_CODE };
        this.timeline = [{ file: 'half-diamond.c', text: 'Workspace loaded', time: Date.now() }];
        this.persist();
      }
      // One-time rename migration: descriptive practical names (+ untitled.c -> new-program.c)
      try {
        const RENAME_KEY = 'vscodeClone.descriptiveNamesV1';
        if (!localStorage.getItem(RENAME_KEY)) {
          const RENAMES = {
            '1.c': 'half-diamond.c', '2.c': 'alphabet-pyramid.c', '3.c': 'number-triangles.c',
            '4.c': 'heart-pattern.c', '5.c': 'prime-armstrong-palindrome.c', '6.c': 'array-and-matrix.c',
            '7.c': 'string-operations.c', '8.c': 'factorial-fibonacci.c', '9.c': 'swap-and-pointers.c',
            '10.c': 'employee-struct.c', '11.c': 'dynamic-memory.c', '12.c': 'file-handling.c',
            '13.c': 'linked-list.c', '14.c': 'bitwise-operations.c', '15.c': 'macros-and-cmdline.c',
            'untitled.c': 'new-program.c'
          };
          let renamedAny = false;
          (this.root.children || []).forEach(child => {
            const newName = RENAMES[child.name];
            if (!newName) return;
            if ((this.root.children || []).some(c => c !== child && c.name === newName)) return;
            const oldPath = this.root.name + '/' + child.name;
            const newPath = this.root.name + '/' + newName;
            child.name = newName;
            if (oldPath in this.savedContents) {
              this.savedContents[newPath] = this.savedContents[oldPath];
              delete this.savedContents[oldPath];
            }
            if (this.selectedPath === oldPath) this.selectedPath = newPath;
            renamedAny = true;
          });
          localStorage.setItem(RENAME_KEY, '1');
          if (renamedAny) this.persist();
        }
      } catch (e) { /* storage unavailable */ }
      // One-time split migration: combined practicals -> one simple file per program
      try {
        const SPLIT_KEY = 'vscodeClone.splitPracticalsV1';
        if (!localStorage.getItem(SPLIT_KEY)) {
          const SPLIT_GROUPS = [
            { old: 'number-triangles.c', news: ['left-triangle.c', 'right-triangle.c', 'downward-triangle.c'] },
            { old: 'array-and-matrix.c', news: ['array-largest-smallest.c', 'matrix-addition.c', 'matrix-multiplication.c'] },
            { old: 'factorial-fibonacci.c', news: ['factorial.c', 'fibonacci.c'] }
          ];
          const contentOf = (nm) => { const p = PRACTICALS.find(x => x.name === nm); return p ? p.content : ''; };
          let splitChanged = false;
          SPLIT_GROUPS.forEach(group => {
            const oldIdx = (this.root.children || []).findIndex(c => c.name === group.old);
            if (oldIdx >= 0) {
              const oldPath = this.root.name + '/' + group.old;
              this.root.children.splice(oldIdx, 1);
              const newNodes = group.news.map(nm => ({ name: nm, type: 'file', content: contentOf(nm) }));
              this.root.children.splice(oldIdx, 0, ...newNodes);
              delete this.savedContents[oldPath];
              group.news.forEach(nm => { this.savedContents[this.root.name + '/' + nm] = contentOf(nm); });
              if (this.selectedPath === oldPath) this.selectedPath = this.root.name + '/' + group.news[0];
              splitChanged = true;
            }
            group.news.forEach(nm => {
              if (!this.root.children.some(c => c.name === nm)) {
                this.root.children.push({ name: nm, type: 'file', content: contentOf(nm) });
                this.savedContents[this.root.name + '/' + nm] = contentOf(nm);
                splitChanged = true;
              }
            });
          });
          localStorage.setItem(SPLIT_KEY, '1');
          if (splitChanged) this.persist();
        }
      } catch (e) { /* storage unavailable */ }
      // One-time merge: add practical files if missing from an older saved workspace
      try {
        const MERGE_KEY = 'vscodeClone.practicalsV2';
        if (!localStorage.getItem(MERGE_KEY)) {
          const present = new Set(this.flattenFiles().map(f => f.path));
          let added = false;
          PRACTICALS.forEach(p => {
            const path = 'c-practical/' + p.name;
            if (!present.has(path)) {
              this.root.children.push({ name: p.name, type: 'file', content: p.content });
              this.savedContents[path] = p.content;
              added = true;
            }
          });
          localStorage.setItem(MERGE_KEY, '1');
          if (added) this.persist();
        }
      } catch (e) { /* storage unavailable */ }
      // Ensure saved content map always has current on-disk content
      this.flattenFiles().forEach(f => {
        if (!(f.path in this.savedContents)) this.savedContents[f.path] = f.node.content || '';
      });
    },

    persist() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          root: this.root,
          savedContents: this.savedContents,
          timeline: this.timeline.slice(-40),
          expanded: Array.from(this.expanded),
          selectedPath: this.selectedPath
        }));
      } catch (e) { /* storage unavailable */ }
    },

    flattenFiles() {
      const out = [];
      const walk = (node, parentPath) => {
        const path = parentPath ? parentPath + '/' + node.name : node.name;
        if (node.type === 'file') out.push({ path, name: node.name, node, folder: parentPath });
        (node.children || []).forEach(c => walk(c, path));
      };
      walk(this.root, '');
      return out;
    },

    findNode(path) {
      if (!path) return null;
      const parts = path.split('/');
      let node = this.root;
      if (parts[0] !== node.name) return null;
      for (let i = 1; i < parts.length; i++) {
        node = (node.children || []).find(c => c.name === parts[i]);
        if (!node) return null;
      }
      return node;
    },

    findParent(path) {
      const idx = path.lastIndexOf('/');
      if (idx < 0) return null;
      return this.findNode(path.slice(0, idx));
    },

    getContent(path) {
      const ed = App.Editor;
      if (ed && ed.models && ed.models.has(path)) return ed.getModelContent(path);
      const node = this.findNode(path);
      return node && node.type === 'file' ? (node.content || '') : '';
    },

    getSavedContent(path) {
      return path in this.savedContents ? this.savedContents[path] : this.getContent(path);
    },

    setSavedContent(path, content) {
      const node = this.findNode(path);
      if (node) node.content = content;
      this.savedContents[path] = content;
      this.persist();
      this.addTimeline(path.split('/').pop(), 'Saved');
      this.renderTree();
    },

    isDirty(path) {
      return this.getContent(path) !== this.getSavedContent(path);
    },

    fileIconSvg(name) {
      if (/\.(c|h|cpp|cc|hpp)$/i.test(name)) {
        return '<img src="assets/icons/c-file.svg" alt="" width="16" height="16">';
      }
      if (/\.txt$/i.test(name)) {
        return '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 1.5H10L12.5 4V14.5H4Z" stroke="#8c8c8c" stroke-width="1.1"/><path d="M10 1.5V4H12.5M6 8H10.5M6 10.5H10.5" stroke="#8c8c8c" stroke-width="1.1" stroke-linecap="round"/></svg>';
      }
      return '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 1.5H10L12.5 4V14.5H4Z" stroke="#8c8c8c" stroke-width="1.1"/><path d="M10 1.5V4H12.5" stroke="#8c8c8c" stroke-width="1.1"/></svg>';
    },

    chevronSvg(expanded) {
      return '<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M6 4L10 8L6 12" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    },

    renderTree() {
      const el = this.treeEl;
      if (!el) return;
      const scrollTop = el.scrollTop;
      const frag = document.createDocumentFragment();
      const buildLevel = (node, parentPath, depth) => {
        const path = parentPath ? parentPath + '/' + node.name : node.name;
        const row = document.createElement('div');
        row.className = 'tree-row' + (node.type === 'folder' ? ' root-folder' : '');
        if (depth === 0) row.classList.add('root-row');
        row.style.paddingLeft = (depth * 14 + 6) + 'px';
        row.dataset.path = path;
        row.setAttribute('role', node.type === 'folder' ? 'treeitem' : 'treeitem');
        if (node.type === 'folder') {
          const expanded = this.expanded.has(path);
          row.innerHTML =
            '<span class="tree-chevron' + (expanded ? ' expanded' : '') + '">' + this.chevronSvg(expanded) + '</span>' +
            '<span class="tree-file-icon"><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1.8 4C1.8 3.4 2.3 3 2.9 3H6.4L8 4.5H13.1C13.7 4.5 14.2 4.9 14.2 5.5V12C14.2 12.6 13.7 13 13.1 13H2.9C2.3 13 1.8 12.6 1.8 12V4Z" fill="#8C8474" stroke="#6E675C" stroke-width="0.8"/></svg></span>' +
            '<span class="tree-label">' + escapeHtml(node.name) + '</span>';
          row.title = path;
          frag.appendChild(row);
          if (expanded) (node.children || []).forEach(c => buildLevel(c, path, depth + 1));
        } else {
          const selected = path === this.selectedPath;
          if (selected) row.classList.add('selected');
          const dirty = this.isDirty(path);
          row.innerHTML =
            '<span class="tree-chevron" style="opacity:0">' + this.chevronSvg(false) + '</span>' +
            '<span class="tree-file-icon">' + this.fileIconSvg(node.name) + '</span>' +
            '<span class="tree-label">' + escapeHtml(node.name) + '</span>' +
            (dirty ? '<span class="tree-dirty-badge">●</span>' : '');
          row.title = path;
          frag.appendChild(row);
        }
      };
      buildLevel(this.root, '', 0);
      el.innerHTML = '';
      el.appendChild(frag);
      el.scrollTop = scrollTop;
    },

    selectFile(path, open = true) {
      const node = this.findNode(path);
      if (!node) return;
      if (node.type === 'folder') {
        if (this.expanded.has(path)) this.expanded.delete(path); else this.expanded.add(path);
        this.selectedPath = path;
        this.persist();
        this.renderTree();
        return;
      }
      this.selectedPath = path;
      this.persist();
      this.renderTree();
      if (open && App.Editor && App.Editor.openFile) App.Editor.openFile(path);
      this.renderOutline();
    },

    uniqueName(folder, base, isFolder) {
      const names = new Set((folder.children || []).map(c => c.name));
      if (!names.has(base)) return base;
      const ext = isFolder ? '' : (base.includes('.') ? '.' + base.split('.').pop() : '');
      const stem = isFolder ? base : base.slice(0, base.length - ext.length);
      let i = 1;
      let candidate = stem + '_' + i + ext;
      while (names.has(candidate)) { i++; candidate = stem + '_' + i + ext; }
      return candidate;
    },

    createEntry(kind, folderPath) {
      const targetFolderPath = folderPath || this.selectedFolderPath();
      const folderNode = this.findNode(targetFolderPath) || this.root;
      const folderAbs = targetFolderPath || this.root.name;
      this.expanded.add(folderAbs);
      this.renderTree();
      const tree = this.treeEl;
      const tempRow = document.createElement('div');
      tempRow.className = 'tree-row' + (kind === 'folder' ? ' root-folder' : '');
      tempRow.style.paddingLeft = (14 + 6) + 'px';
      tempRow.innerHTML =
        '<span class="tree-chevron" style="opacity:0">' + this.chevronSvg(false) + '</span>' +
        '<span class="tree-file-icon">' + (kind === 'folder'
          ? '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1.8 4C1.8 3.4 2.3 3 2.9 3H6.4L8 4.5H13.1C13.7 4.5 14.2 4.9 14.2 5.5V12C14.2 12.6 13.7 13 13.1 13H2.9C2.3 13 1.8 12.6 1.8 12V4Z" fill="#8C8474"/></svg>'
          : this.fileIconSvg('new.c')) + '</span>' +
        '<input class="tree-inline-input" type="text" value="" placeholder="' + (kind === 'folder' ? 'folder name' : 'filename.c') + '" spellcheck="false">';
      // Append after last row of the expanded folder (simple: append at end of tree)
      tree.appendChild(tempRow);
      tempRow.scrollIntoView({ block: 'nearest' });
      const input = tempRow.querySelector('input');
      input.focus();
      if (kind === 'file') input.select();
      let done = false;
      const commit = (ok) => {
        if (done) return;
        done = true;
        const name = input.value.trim().replace(/[\\/:*?"<>|]/g, '');
        tempRow.remove();
        if (!ok || !name) { this.renderTree(); return; }
        const finalName = this.uniqueName(folderNode, name, kind === 'folder');
        const node = kind === 'folder'
          ? { name: finalName, type: 'folder', children: [] }
          : { name: finalName, type: 'file', content: '' };
        folderNode.children = folderNode.children || [];
        folderNode.children.push(node);
        const newPath = folderAbs + '/' + finalName;
        if (node.type === 'file') this.savedContents[newPath] = '';
        this.persist();
        this.renderTree();
        if (node.type === 'file') this.selectFile(newPath);
        if (App.Interactions) App.Interactions.toast((kind === 'folder' ? 'Folder' : 'File') + ' created: ' + finalName);
      };
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') commit(true);
        else if (e.key === 'Escape') commit(false);
        e.stopPropagation();
      });
      input.addEventListener('blur', () => commit(true));
    },

    selectedFolderPath() {
      const node = this.findNode(this.selectedPath);
      if (node && node.type === 'folder') return this.selectedPath;
      const idx = this.selectedPath.lastIndexOf('/');
      return idx > 0 ? this.selectedPath.slice(0, idx) : this.root.name;
    },

    renameEntry(path) {
      const node = this.findNode(path);
      if (!node || node === this.root) return;
      const row = this.treeEl.querySelector('[data-path="' + CSS.escape(path) + '"]');
      if (!row) return;
      const label = row.querySelector('.tree-label');
      const input = document.createElement('input');
      input.className = 'tree-inline-input';
      input.value = node.name;
      input.spellcheck = false;
      label.replaceWith(input);
      input.focus();
      input.select();
      let done = false;
      const commit = (ok) => {
        if (done) return;
        done = true;
        const name = input.value.trim().replace(/[\\/:*?"<>|]/g, '');
        if (ok && name && name !== node.name) {
          const parent = this.findParent(path);
          if (parent && !(parent.children || []).some(c => c.name === name)) {
            const oldPath = path;
            node.name = name;
            const idx = oldPath.lastIndexOf('/');
            const newPath = (idx >= 0 ? oldPath.slice(0, idx + 1) : '') + name;
            // Remap saved contents + open editor model key
            const remap = (obj) => {
              const entries = Object.entries(obj).filter(([k]) => k === oldPath || k.startsWith(oldPath + '/'));
              entries.forEach(([k, v]) => {
                delete obj[k];
                obj[newPath + k.slice(oldPath.length)] = v;
              });
            };
            remap(this.savedContents);
            if (this.selectedPath === oldPath) this.selectedPath = newPath;
            if (App.Editor && App.Editor.renameFile) App.Editor.renameFile(oldPath, newPath, name);
            this.persist();
            if (App.Interactions) App.Interactions.toast('Renamed to ' + name);
          }
        }
        this.renderTree();
        this.renderOutline();
      };
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') commit(true);
        else if (e.key === 'Escape') commit(false);
        e.stopPropagation();
      });
      input.addEventListener('blur', () => commit(true));
    },

    deleteEntry(path) {
      const node = this.findNode(path);
      if (!node || node === this.root) return;
      const parent = this.findParent(path);
      if (!parent) return;
      const label = node.type === 'folder' ? 'folder "' + node.name + '" and its contents' : 'file "' + node.name + '"';
      if (!window.confirm('Delete ' + label + '?')) return;
      parent.children = (parent.children || []).filter(c => c !== node);
      Object.keys(this.savedContents).forEach(k => {
        if (k === path || k.startsWith(path + '/')) delete this.savedContents[k];
      });
      if (App.Editor && App.Editor.closeFile) App.Editor.closeFile(path, true);
      if (this.selectedPath === path || this.selectedPath.startsWith(path + '/')) {
        const remaining = this.flattenFiles();
        this.selectedPath = remaining.length ? remaining[0].path : this.root.name;
      }
      this.persist();
      this.renderTree();
      this.renderOutline();
      if (App.Interactions) App.Interactions.toast('Deleted ' + node.name);
    },

    symbolsIn(content) {
      const symbols = [];
      const lines = (content || '').split('\n');
      const fnRe = /^\s*(?:static\s+|inline\s+)?(?:int|void|char|float|double|long|short|unsigned|signed|size_t|bool|_Bool|[A-Za-z_]\w*)\s+([A-Za-z_]\w*)\s*\([^)]*\)\s*\{?\s*$/;
      lines.forEach((line, i) => {
        const m = line.match(fnRe);
        if (m && !/^\s*(if|for|while|switch|sizeof)\b/.test(line)) {
          symbols.push({ name: m[1], line: i + 1, kind: 'function' });
        }
      });
      return symbols;
    },

    renderOutline() {
      const body = document.getElementById('outline-body');
      if (!body) return;
      const path = App.Editor && App.Editor.activePath ? App.Editor.activePath : this.selectedPath;
      const node = this.findNode(path);
      const symbols = node && node.type === 'file' ? this.symbolsIn(this.getContent(path)) : [];
      if (!symbols.length) {
        body.innerHTML = '<div style="padding:4px 6px;">The active editor has no symbols.</div>';
        return;
      }
      body.innerHTML = symbols.map(s =>
        '<div class="outline-item" data-line="' + s.line + '">' +
        '<svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 3L11 8L4 13V3Z" fill="#b180d7"/></svg>' +
        '<span>' + escapeHtml(s.name) + '</span></div>'
      ).join('');
      body.querySelectorAll('.outline-item').forEach(el => {
        el.addEventListener('click', () => {
          if (App.Editor && App.Editor.goToLine) App.Editor.goToLine(parseInt(el.dataset.line, 10), 1);
        });
      });
    },

    addTimeline(file, text) {
      this.timeline.push({ file, text, time: Date.now() });
      this.persist();
      this.renderTimeline();
    },

    renderTimeline() {
      const body = document.getElementById('timeline-body');
      if (!body) return;
      if (!this.timeline.length) {
        body.innerHTML = '<div style="padding:4px 6px;">No timeline entries yet. Save a file to record it here.</div>';
        return;
      }
      body.innerHTML = this.timeline.slice().reverse().map(t => {
        const d = new Date(t.time);
        const hh = String(d.getHours()).padStart(2, '0');
        const mm = String(d.getMinutes()).padStart(2, '0');
        const ss = String(d.getSeconds()).padStart(2, '0');
        return '<div class="timeline-item"><span>' + escapeHtml(t.file) + ' — ' + escapeHtml(t.text) + '</span>' +
          '<span class="timeline-time">' + hh + ':' + mm + ':' + ss + '</span></div>';
      }).join('');
    },

    bindToolbar() {
      const on = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
      on('explorer-new-file-btn', () => this.createEntry('file'));
      on('explorer-new-folder-btn', () => this.createEntry('folder'));
      on('explorer-refresh-btn', () => { this.renderTree(); this.renderOutline(); if (App.Interactions) App.Interactions.toast('Explorer refreshed'); });
      on('explorer-collapse-btn', () => {
        this.expanded.clear();
        this.renderTree();
        if (App.Interactions) App.Interactions.toast('All folders collapsed');
      });
      on('explorer-more-btn', () => {
        if (App.Interactions && App.Interactions.showContextMenu) {
          const r = document.getElementById('explorer-more-btn').getBoundingClientRect();
          App.Interactions.showContextMenu(r.left, r.bottom + 4, [
            { label: 'New File...', action: () => this.createEntry('file') },
            { label: 'New Folder...', action: () => this.createEntry('folder') },
            { sep: true },
            { label: 'Refresh Explorer', action: () => this.renderTree() },
            { label: 'Collapse Folders', action: () => { this.expanded.clear(); this.renderTree(); } }
          ]);
        }
      });

      const tree = this.treeEl;
      if (tree) {
        tree.addEventListener('click', (e) => {
          const row = e.target.closest('.tree-row');
          if (!row) return;
          const path = row.dataset.path;
          if (row.querySelector('input')) return;
          this.selectFile(path);
        });
        tree.addEventListener('contextmenu', (e) => {
          const row = e.target.closest('.tree-row');
          if (!row) return;
          e.preventDefault();
          const path = row.dataset.path;
          const node = this.findNode(path);
          if (!node) return;
          if (node.type === 'file' && this.selectedPath !== path) this.selectedPath = path;
          this.renderTree();
          if (App.Interactions && App.Interactions.showContextMenu) {
            App.Interactions.showContextMenu(e.clientX, e.clientY, [
              { label: 'New File...', action: () => this.createEntry('file', node.type === 'folder' ? path : this.selectedFolderPath()) },
              { label: 'New Folder...', action: () => this.createEntry('folder', node.type === 'folder' ? path : this.selectedFolderPath()) },
              { sep: true },
              { label: 'Rename...', disabled: node === this.root, action: () => this.renameEntry(path) },
              { label: 'Delete', disabled: node === this.root, action: () => this.deleteEntry(path) },
              { sep: true },
              { label: 'Refresh Explorer', action: () => this.renderTree() }
            ]);
          }
        });
        tree.addEventListener('keydown', (e) => {
          if (e.key === 'F2' && this.selectedPath) {
            e.preventDefault();
            this.renameEntry(this.selectedPath);
          } else if (e.key === 'Delete' && this.selectedPath) {
            e.preventDefault();
            this.deleteEntry(this.selectedPath);
          }
        });
      }

      this.bindAccordions();
    },

    bindAccordions() {
      [['outline-header', 'outline-body'], ['timeline-header', 'timeline-body']].forEach(([hId, bId]) => {
        const header = document.getElementById(hId);
        const body = document.getElementById(bId);
        if (!header || !body || header.dataset.bound) return;
        header.dataset.bound = '1';
        header.addEventListener('click', () => {
          const expanded = header.getAttribute('aria-expanded') === 'true';
          header.setAttribute('aria-expanded', expanded ? 'false' : 'true');
          body.classList.toggle('hidden', expanded);
          if (!expanded) {
            if (hId === 'outline-header') this.renderOutline();
            else this.renderTimeline();
          }
        });
      });
    }
  };

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  App.Explorer = Explorer;
})();
