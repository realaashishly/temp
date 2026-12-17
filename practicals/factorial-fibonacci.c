#include <stdio.h>

long long factIter(int n) {
    long long r = 1;
    for (int i = 2; i <= n; i++) r *= i;
    return r;
}
long long factRec(int n) { return n <= 1 ? 1 : n * factRec(n - 1); }

void printFibIter(int n) {
    long long a = 0, b = 1;
    printf("Fibonacci (iterative): ");
    for (int i = 0; i < n; i++) { printf("%lld ", a); long long t = a + b; a = b; b = t; }
    printf("\n");
}
void printFibRecHelper(long long a, long long b, int count) {
    if (count == 0) return;
    printf("%lld ", a);
    printFibRecHelper(b, a + b, count - 1);
}
long long fibRec(int n) { return n <= 1 ? n : fibRec(n - 1) + fibRec(n - 2); }

int main(void) {
    int n;
    printf("Enter a number n: ");
    if (scanf("%d", &n) != 1 || n < 0) { printf("Invalid input.\n"); return 1; }
    if (n > 20) { printf("Number too large (max 20 for exact factorial/fibonacci in long long).\n"); return 1; }
    printf("Factorial (iterative)  = %lld\n", factIter(n));
    printf("Factorial (recursive)  = %lld\n", factRec(n));
    printFibIter(n + 1);
    printf("Fibonacci (recursive print): ");
    printFibRecHelper(0, 1, n + 1);
    printf("\n");
    printf("Fibonacci term F(%d) by recursion = %lld\n", n, fibRec(n));
    return 0;
}
