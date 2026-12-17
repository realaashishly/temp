#include <stdio.h>

int main(void) {
    FILE *fp = fopen("practical.txt", "w");
    if (fp == NULL) { printf("Could not create file.\n"); return 1; }
    fputs("Hello from C file handling.\n", fp);
    fputs("This is line two of the file.\n", fp);
    fputs("Counting characters words and lines.\n", fp);
    fclose(fp);

    fp = fopen("practical.txt", "r");
    if (fp == NULL) { printf("Could not open file for reading.\n"); return 1; }
    printf("File contents:\n");
    int ch, chars = 0, words = 0, lines = 0, inWord = 0;
    while ((ch = fgetc(fp)) != EOF) {
        putchar(ch);
        chars++;
        if (ch == '\n') lines++;
        if (ch == ' ' || ch == '\n' || ch == '\t') inWord = 0;
        else if (!inWord) { words++; inWord = 1; }
    }
    fclose(fp);
    printf("\nCharacters = %d, Words = %d, Lines = %d\n", chars, words, lines);
    return 0;
}
