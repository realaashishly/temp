#include <stdio.h>

int main(void) {
    int n;
    printf("Enter a number: ");
    if (scanf("%d", &n) != 1) { printf("Invalid input.\n"); return 1; }
    printf("%d is %s (bitwise check: n & 1 = %d)\n", n, ((n & 1) == 0) ? "even" : "odd", n & 1);

    if (n < 0) printf("Set bits counted on the unsigned value of %d (two's complement).\n", n);
    int count = 0;
    unsigned int t = (unsigned int)n;
    while (t > 0) { count += (t & 1u); t >>= 1; }
    printf("Number of set bits in %d = %d\n", n, count);

    int a, b;
    printf("Enter two numbers to swap: ");
    if (scanf("%d %d", &a, &b) != 2) { printf("Invalid input.\n"); return 1; }
    printf("Before swap: a = %d, b = %d\n", a, b);
    a ^= b;
    b ^= a;
    a ^= b;
    printf("After swap without temporary variable: a = %d, b = %d\n", a, b);
    return 0;
}
