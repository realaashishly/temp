#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

void display(Node *head) {
    if (head == NULL) { printf("List is empty.\n"); return; }
    printf("List: ");
    for (Node *t = head; t != NULL; t = t->next) printf("%d -> ", t->data);
    printf("NULL\n");
}
Node *insertBegin(Node *head, int value) {
    Node *n = (Node *)malloc(sizeof(Node));
    if (n == NULL) { printf("Memory allocation failed.\n"); return head; }
    n->data = value; n->next = head;
    return n;
}
Node *insertEnd(Node *head, int value) {
    Node *n = (Node *)malloc(sizeof(Node));
    if (n == NULL) { printf("Memory allocation failed.\n"); return head; }
    n->data = value; n->next = NULL;
    if (head == NULL) return n;
    Node *t = head;
    while (t->next != NULL) t = t->next;
    t->next = n;
    return head;
}
Node *deleteNode(Node *head, int value) {
    Node *prev = NULL, *cur = head;
    while (cur != NULL && cur->data != value) { prev = cur; cur = cur->next; }
    if (cur == NULL) { printf("Value %d not found.\n", value); return head; }
    if (prev == NULL) head = cur->next; else prev->next = cur->next;
    free(cur);
    printf("Deleted %d.\n", value);
    return head;
}
int main(void) {
    Node *head = NULL;
    int choice, value;
    for (;;) {
        printf("\n1. Insert at beginning\n2. Insert at end\n3. Delete a node\n4. Display list\n0. Exit\n");
        printf("Enter your choice: ");
        if (scanf("%d", &choice) != 1) { printf("Invalid input.\n"); return 1; }
        if (choice == 0) break;
        switch (choice) {
            case 1:
                printf("Enter value: "); scanf("%d", &value);
                head = insertBegin(head, value); break;
            case 2:
                printf("Enter value: "); scanf("%d", &value);
                head = insertEnd(head, value); break;
            case 3:
                printf("Enter value to delete: "); scanf("%d", &value);
                head = deleteNode(head, value); break;
            case 4:
                display(head); break;
            default:
                printf("Invalid choice.\n"); break;
        }
    }
    while (head != NULL) { Node *t = head; head = head->next; free(t); }
    return 0;
}
