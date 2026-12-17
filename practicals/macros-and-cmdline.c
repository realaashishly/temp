#include <stdio.h>
#include <stdlib.h>

#define PI 3.14159
#define AREA(r) (PI * (r) * (r))
#define MAX(a, b) ((a) > (b) ? (a) : (b))

enum Days { MONDAY = 1, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY };

typedef struct {
    int id;
    char name[20];
} Student;

int main(int argc, char *argv[]) {
    double radius = 7.0;
    printf("Area of circle (radius %.2f) using macro = %.3f\n", radius, AREA(radius));
    printf("Maximum of 10 and 25 using macro = %d\n", MAX(10, 25));

    printf("Days of the week: ");
    for (int d = MONDAY; d <= SUNDAY; d++) printf("%d ", d);
    printf("\n");

    Student s = {101, "Aashish"};
    printf("Student (typedef struct): id = %d, name = %s\n", s.id, s.name);

    if (argc != 3) {
        printf("Usage: %s <number1> <number2>\n", argv[0]);
        return 1;
    }
    int x = atoi(argv[1]);
    int y = atoi(argv[2]);
    printf("Sum of %d and %d (command-line arguments) = %d\n", x, y, x + y);
    return 0;
}
