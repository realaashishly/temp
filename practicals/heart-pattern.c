#include <stdio.h>

int main(void) {
    double x, y;
    for (y = 1.4; y > -1.4; y -= 0.1) {
        for (x = -1.5; x < 1.5; x += 0.05) {
            double a = x * x + y * y - 1.0;
            if (a * a * a - x * x * y * y * y <= 0.0)
                putchar('*');
            else
                putchar(' ');
        }
        putchar('\n');
    }
    return 0;
}
