#include <stdio.h>

int main(void) {
    int n, i, j, space;
    printf("Enter number of rows for half diamond: ");
    if (scanf("%d", &n) != 1 || n <= 0) {
        printf("Invalid input.\n");
        return 1;
    }
    for (i = 1; i <= n; i++) {
        for (space = 1; space <= n - i; space++) printf(" ");
        for (j = 1; j <= i; j++) printf("%d ", j);
        for (j = i - 1; j >= 1; j--) printf("%d ", j);
        printf("\n");
    }
    for (i = n - 1; i >= 1; i--) {
        for (space = 1; space <= n - i; space++) printf(" ");
        for (j = 1; j <= i; j++) printf("%d ", j);
        for (j = i - 1; j >= 1; j--) printf("%d ", j);
        printf("\n");
    }
    return 0;
}
