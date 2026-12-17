#include <stdio.h>

int main(void) {
    int n, i, j, k, temp, largest, smallest;
    int a[100];
    printf("Enter number of elements: ");
    if (scanf("%d", &n) != 1 || n <= 0 || n > 100) { printf("Invalid input.\n"); return 1; }
    printf("Enter %d elements:\n", n);
    for (i = 0; i < n; i++) scanf("%d", &a[i]);

    largest = smallest = a[0];
    for (i = 1; i < n; i++) {
        if (a[i] > largest) largest = a[i];
        if (a[i] < smallest) smallest = a[i];
    }
    printf("Largest element: %d\n", largest);
    printf("Smallest element: %d\n", smallest);

    for (i = 0; i < n - 1; i++)
        for (j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) { temp = a[j]; a[j] = a[j + 1]; a[j + 1] = temp; }
    printf("Sorted array in ascending order: ");
    for (i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");

    int A[3][3], B[3][3], C[3][3], P[3][3];
    printf("\nEnter 3x3 matrix A:\n");
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) scanf("%d", &A[i][j]);
    printf("Enter 3x3 matrix B:\n");
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) scanf("%d", &B[i][j]);

    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) C[i][j] = A[i][j] + B[i][j];
    printf("\nMatrix Addition (A + B):\n");
    for (i = 0; i < 3; i++) { for (j = 0; j < 3; j++) printf("%d ", C[i][j]); printf("\n"); }

    for (i = 0; i < 3; i++)
        for (j = 0; j < 3; j++) {
            P[i][j] = 0;
            for (k = 0; k < 3; k++) P[i][j] += A[i][k] * B[k][j];
        }
    printf("\nMatrix Multiplication (A x B):\n");
    for (i = 0; i < 3; i++) { for (j = 0; j < 3; j++) printf("%d ", P[i][j]); printf("\n"); }
    return 0;
}
