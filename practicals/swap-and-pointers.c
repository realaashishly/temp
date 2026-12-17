#include <stdio.h>

void swapByValue(int a, int b) {
    int t = a; a = b; b = t;
    printf("Inside call by value: a = %d, b = %d (outside values unchanged)\n", a, b);
}
void swapByReference(int *a, int *b) {
    int t = *a; *a = *b; *b = t;
}
int main(void) {
    int a = 10, b = 20;
    printf("Before: a = %d, b = %d\n", a, b);
    swapByValue(a, b);
    printf("After call by value: a = %d, b = %d\n", a, b);
    swapByReference(&a, &b);
    printf("After call by reference: a = %d, b = %d\n", a, b);

    int arr[] = {10, 20, 30, 40, 50};
    int *p = arr;
    printf("\nArray elements using pointer arithmetic:\n");
    for (int i = 0; i < 5; i++) printf("*(p + %d) = %d\n", i, *(p + i));
    printf("Traversing with pointer increment:\n");
    for (int i = 0; i < 5; i++) { printf("%d ", *p); p++; }
    printf("\n");
    return 0;
}
