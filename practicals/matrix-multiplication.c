#include <stdio.h>

int main(void) {
    int A[3][3], B[3][3], P[3][3], i, j, k;
    printf("Enter 3x3 matrix A:\n");
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) scanf("%d", &A[i][j]);
    printf("Enter 3x3 matrix B:\n");
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) scanf("%d", &B[i][j]);

    for (i = 0; i < 3; i++)
        for (j = 0; j < 3; j++) {
            P[i][j] = 0;
            for (k = 0; k < 3; k++) P[i][j] += A[i][k] * B[k][j];
        }
    printf("\nMatrix Multiplication (A x B):\n");
    for (i = 0; i < 3; i++) { for (j = 0; j < 3; j++) printf("%d ", P[i][j]); printf("\n"); }
    return 0;
}
