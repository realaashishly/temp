#include <stdio.h>

int main(void) {
    int n, i, j;
    printf("Enter number of rows: ");
    if (scanf("%d", &n) != 1 || n <= 0) { printf("Invalid input.\n"); return 1; }
    printf("\nLeft triangle:\n");
    for (i = 1; i <= n; i++) {
        for (j = 1; j <= i; j++) printf("%d ", j);
        printf("\n");
    }
    printf("\nRight triangle:\n");
    for (i = 1; i <= n; i++) {
        for (j = 1; j <= n - i; j++) printf("  ");
        for (j = 1; j <= i; j++) printf("%d ", j);
        printf("\n");
    }
    printf("\nDownward triangle:\n");
    for (i = n; i >= 1; i--) {
        for (j = 1; j <= i; j++) printf("%d ", j);
        printf("\n");
    }
    return 0;
}
