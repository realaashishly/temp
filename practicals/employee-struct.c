#include <stdio.h>

typedef struct {
    int id;
    char name[30];
    float salary;
} Employee;

union Demo {
    int i;
    float f;
    char c;
};

int main(void) {
    int n, i;
    printf("Enter number of employees: ");
    if (scanf("%d", &n) != 1 || n <= 0 || n > 100) { printf("Invalid input.\n"); return 1; }
    Employee emp[100];
    for (i = 0; i < n; i++) {
        printf("Enter id, name and salary for employee %d: ", i + 1);
        if (scanf("%d %s %f", &emp[i].id, emp[i].name, &emp[i].salary) != 3) {
            printf("Invalid input.\n");
            return 1;
        }
    }
    int maxIdx = 0;
    for (i = 1; i < n; i++)
        if (emp[i].salary > emp[maxIdx].salary) maxIdx = i;
    printf("\nEmployee with highest salary:\n");
    printf("ID: %d, Name: %s, Salary: %.2f\n", emp[maxIdx].id, emp[maxIdx].name, emp[maxIdx].salary);

    printf("\n--- Struct vs Union ---\n");
    printf("Size of struct Employee = %zu bytes\n", sizeof(Employee));
    printf("Size of union Demo = %zu bytes\n", sizeof(union Demo));
    union Demo u;
    u.i = 65;
    printf("union: u.i = %d, u.c = %c (same memory is shared)\n", u.i, u.c);
    u.f = 3.14f;
    printf("union: after u.f = 3.14, u.f = %.2f (u.i now reinterprets the same bytes)\n", u.f);
    printf("Note: struct keeps separate memory for every member; all union members share one memory block.\n");
    return 0;
}
