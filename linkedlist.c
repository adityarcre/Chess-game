#include <stdio.h>
#include <stdlib.h>

// Define the node structure
struct Node {
    int data;
    struct Node* next;
};

// Function to print all elements of the linked list
void printList(struct Node* n) {
    while (n != NULL) {
        printf("%d -> ", n->data);
        n = n->next;
    }
    printf("NULL\n");
}

int main() {
    // Allocate 3 nodes in the heap
    struct Node* head = NULL;
    struct Node* second = NULL;
    struct Node* third = NULL;

    head = (struct Node*)malloc(sizeof(struct Node));
    second = (struct Node*)malloc(sizeof(struct Node));
    third = (struct Node*)malloc(sizeof(struct Node));

    // Assign data and link nodes
    head->data = 1;      // first node data
    head->next = second; // link to second node

    second->data = 2;      // second node data
    second->next = third;  // link to third node

    third->data = 3;       // third node data
    third->next = NULL;    // last node points to NULL

    // Print the linked list
    printList(head);

    // Free allocated memory
    free(head);
    free(second);
    free(third);

    return 0;
}
