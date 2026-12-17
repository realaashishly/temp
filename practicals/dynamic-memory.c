#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, i;
    long sum = 0;
    printf("Enter number of integers (malloc): ");
    if (scanf("%d", &n) != 1 || n <= 0) { printf("Invalid input.\n"); return 1; }
    int *a = (int *)malloc(n * sizeof(int));
    if (a == NULL) { printf("malloc failed.\n"); return 1; }
    printf("Enter %d integers:\n", n);
    for (i = 0; i < n; i++) { scanf("%d", &a[i]); sum += a[i]; }
    printf("malloc block: sum = %ld, average = %.2f\n", sum, (double)sum / n);

    int m;
    printf("\nEnter number of integers (calloc): ");
    if (scanf("%d", &m) != 1 || m <= 0) { free(a); printf("Invalid input.\n"); return 1; }
    int *b = (int *)calloc(m, sizeof(int));
    if (b == NULL) { free(a); printf("calloc failed.\n"); return 1; }
    printf("calloc block is zero-initialized: ");
    for (i = 0; i < m; i++) printf("%d ", b[i]);
    printf("\nEnter %d integers:\n", m);
    long sumB = 0;
    for (i = 0; i < m; i++) { scanf("%d", &b[i]); sumB += b[i]; }
    printf("calloc block: sum = %ld, average = %.2f\n", sumB, (double)sumB / m);

    int newN;
    printf("\nEnter new size for the malloc block (realloc): ");
    if (scanf("%d", &newN) != 1 || newN <= 0) { free(a); free(b); printf("Invalid input.\n"); return 1; }
    int *tmp = (int *)realloc(a, newN * sizeof(int));
    if (tmp == NULL) { free(a); free(b); printf("realloc failed.\n"); return 1; }
    a = tmp;
    if (newN > n) {
        printf("Enter %d more integers:\n", newN - n);
        for (i = n; i < newN; i++) scanf("%d", &a[i]);
    }
    long sum2 = 0;
    for (i = 0; i < newN; i++) sum2 += a[i];
    printf("After realloc (%d elements): sum = %ld, average = %.2f\n", newN, sum2, (double)sum2 / newN);
    printf("Elements: ");
    for (i = 0; i < newN; i++) printf("%d ", a[i]);
    printf("\n");

    free(a);
    free(b);
    printf("Memory freed successfully.\n");
    return 0;
}
