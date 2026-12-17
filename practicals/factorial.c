#include <stdio.h>

long long factIter(int n) {
    long long r = 1;
    for (int i = 2; i <= n; i++) r *= i;
    return r;
}
long long factRec(int n) { return n <= 1 ? 1 : n * factRec(n - 1); }

int main(void) {
    int n;
    printf("Enter a number: ");
    if (scanf("%d", &n) != 1 || n < 0) { printf("Invalid input.\n"); return 1; }
    if (n > 20) { printf("Number too large (max 20 for exact factorial in long long).\n"); return 1; }
    printf("Factorial (iterative)  = %lld\n", factIter(n));
    printf("Factorial (recursive)  = %lld\n", factRec(n));
    return 0;
}
