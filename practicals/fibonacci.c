#include <stdio.h>

void printFibIter(int terms) {
    long long a = 0, b = 1;
    printf("Fibonacci (iterative): ");
    for (int i = 0; i < terms; i++) { printf("%lld ", a); long long t = a + b; a = b; b = t; }
    printf("\n");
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
    if (scanf("%d", &n) != 1 || n <= 0) { printf("Invalid input.\n"); return 1; }
    if (n > 25) { printf("Number too large (max 25).\n"); return 1; }
    printFibIter(n);
    printf("Fibonacci (recursive print): ");
    printFibRec(0, 1, n);
    printf("\n");
    printf("Fibonacci term F(%d) by recursion = %lld\n", n - 1, fibRec(n - 1));
    return 0;
}
