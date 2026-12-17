#include <stdio.h>

int main(void) {
    int n, i, j;
    char ch;
    printf("Enter number of rows for alphabet pyramid: ");
    if (scanf("%d", &n) != 1 || n <= 0) { printf("Invalid input.\n"); return 1; }
    for (i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) printf("  ");
        ch = 'A';
        for (j = 1; j <= i; j++) printf("%c ", ch++);
        printf("\n");
    }
    return 0;
}
