#include <stdio.h>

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
        printf("\n--- Number Menu ---\n");
        printf("1. Check Prime\n2. Check Armstrong\n3. Check Palindrome\n0. Exit\n");
        printf("Enter your choice: ");
        if (scanf("%d", &choice) != 1) { printf("Invalid input.\n"); return 1; }
        if (choice == 0) break;
        printf("Enter a number: ");
        if (scanf("%d", &n) != 1) { printf("Invalid input.\n"); return 1; }
        switch (choice) {
            case 1: printf("%d is %sprime.\n", n, isPrime(n) ? "" : "not "); break;
            case 2: printf("%d is %san Armstrong number.\n", n, isArmstrong(n) ? "" : "not "); break;
            case 3: printf("%d is %sa palindrome.\n", n, isPalindromeNum(n) ? "" : "not "); break;
            default: printf("Invalid choice.\n"); break;
        }
    }
    return 0;
}
