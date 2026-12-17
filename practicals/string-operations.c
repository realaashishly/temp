#include <stdio.h>

int main(void) {
    char s[200];
    int i, len = 0;
    printf("Enter a string: ");
    if (fgets(s, sizeof(s), stdin) == NULL) return 1;
    while (s[len] != '\0' && s[len] != '\n') len++;
    s[len] = '\0';

    printf("Length = %d\n", len);

    int pal = 1;
    for (i = 0; i < len / 2; i++)
        if (s[i] != s[len - 1 - i]) pal = 0;
    printf("Palindrome: %s\n", pal ? "Yes" : "No");

    int vowels = 0, consonants = 0, words = 0, inWord = 0;
    for (i = 0; i < len; i++) {
        char c = s[i];
        if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) {
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u' ||
                c == 'A' || c == 'E' || c == 'I' || c == 'O' || c == 'U') vowels++;
            else consonants++;
        }
        if (c != ' ' && c != '\t') { if (!inWord) { words++; inWord = 1; } }
        else inWord = 0;
    }
    printf("Vowels = %d, Consonants = %d, Words = %d\n", vowels, consonants, words);

    printf("Reversed string: ");
    for (i = len - 1; i >= 0; i--) putchar(s[i]);
    printf("\n");
    return 0;
}
