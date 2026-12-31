const DSA_PROGRAMS = [
  {
    id: "dsa-a1",
    category: "dsa-a",
    categoryLabel: "DSA Part A",
    number: "Part A - 1",
    title: "Library Book Management (Dynamic Memory)",
    lang: "c",
    filename: "part_a_prog1.c",
    description: "Develop a menu-driven C program using a Book structure and dynamic memory allocation (realloc) with create(), display(), search(), issueBook(), and returnBook() functions.",
    code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Book
{
    int Book_ID;
    char Title[100];
    char Author[100];
    float Price;
    int Availability; // 1 = Available, 0 = Issued
};

struct Book *books = NULL;
int N = 0;

/* Function to create/add book records */
void create()
{
    int newBooks, i;
    struct Book *temp;

    printf("\\nEnter number of books to add: ");
    scanf("%d", &newBooks);

    if (newBooks <= 0)
    {
        printf("Invalid number of books!\\n");
        return;
    }

    /* Increase memory for new books */
    temp = (struct Book *)realloc(books, (N + newBooks) * sizeof(struct Book));
    if (temp == NULL)
    {
        printf("Memory allocation failed!\\n");
        return;
    }
    books = temp;

    printf("\\nEnter details of %d books:\\n", newBooks);
    for (i = N; i < N + newBooks; i++)
    {
        printf("\\nBook %d\\n", i + 1);
        printf("Enter Book ID: ");
        scanf("%d", &books[i].Book_ID);
        printf("Enter Title: ");
        scanf(" %99[^\\n]", books[i].Title);
        printf("Enter Author: ");
        scanf(" %99[^\\n]", books[i].Author);
        printf("Enter Price: ");
        scanf("%f", &books[i].Price);
        books[i].Availability = 1;
    }

    N = N + newBooks;
    printf("\\nBook records added successfully!\\n");
}

/* Function to display all books */
void display()
{
    int i;
    if (N == 0)
    {
        printf("\\nNo book records available!\\n");
        return;
    }

    printf("\\n========== BOOK RECORDS ==========\\n");
    for (i = 0; i < N; i++)
    {
        printf("\\nBook ID      : %d", books[i].Book_ID);
        printf("\\nTitle        : %s", books[i].Title);
        printf("\\nAuthor       : %s", books[i].Author);
        printf("\\nPrice        : %.2f", books[i].Price);
        if (books[i].Availability == 1)
            printf("\\nAvailability : Available\\n");
        else
            printf("\\nAvailability : Issued\\n");
    }
}

/* Function to search book by ID */
void search()
{
    int id, i;
    int found = 0;

    if (N == 0)
    {
        printf("\\nNo book records available!\\n");
        return;
    }

    printf("\\nEnter Book ID to search: ");
    scanf("%d", &id);

    for (i = 0; i < N; i++)
    {
        if (books[i].Book_ID == id)
        {
            printf("\\n========== BOOK FOUND ==========\\n");
            printf("Book ID      : %d\\n", books[i].Book_ID);
            printf("Title        : %s\\n", books[i].Title);
            printf("Author       : %s\\n", books[i].Author);
            printf("Price        : %.2f\\n", books[i].Price);
            if (books[i].Availability == 1)
                printf("Availability : Available\\n");
            else
                printf("Availability : Issued\\n");
            found = 1;
            break;
        }
    }

    if (found == 0)
        printf("\\nBook not found!\\n");
}

/* Function to issue a book */
void issueBook()
{
    int id, i;
    int found = 0;

    if (N == 0)
    {
        printf("\\nNo book records available!\\n");
        return;
    }

    printf("\\nEnter Book ID to issue: ");
    scanf("%d", &id);

    for (i = 0; i < N; i++)
    {
        if (books[i].Book_ID == id)
        {
            found = 1;
            if (books[i].Availability == 1)
            {
                books[i].Availability = 0;
                printf("\\nBook issued successfully!\\n");
            }
            else
            {
                printf("\\nBook is already issued!\\n");
            }
            break;
        }
    }

    if (found == 0)
        printf("\\nBook not found!\\n");
}

/* Function to return a book */
void returnBook()
{
    int id, i;
    int found = 0;

    if (N == 0)
    {
        printf("\\nNo book records available!\\n");
        return;
    }

    printf("\\nEnter Book ID to return: ");
    scanf("%d", &id);

    for (i = 0; i < N; i++)
    {
        if (books[i].Book_ID == id)
        {
            found = 1;
            if (books[i].Availability == 0)
            {
                books[i].Availability = 1;
                printf("\\nBook returned successfully!\\n");
            }
            else
            {
                printf("\\nBook was not issued!\\n");
            }
            break;
        }
    }

    if (found == 0)
        printf("\\nBook not found!\\n");
}

/* Main function */
int main()
{
    int choice;
    do
    {
        printf("\\n\\n========== LIBRARY MENU ==========");
        printf("\\n1. Add Book Records");
        printf("\\n2. Display All Book Records");
        printf("\\n3. Search Book by Book ID");
        printf("\\n4. Issue a Book");
        printf("\\n5. Return a Book");
        printf("\\n6. Exit");
        printf("\\nEnter your choice: ");
        scanf("%d", &choice);

        switch (choice)
        {
        case 1:
            create();
            break;
        case 2:
            display();
            break;
        case 3:
            search();
            break;
        case 4:
            issueBook();
            break;
        case 5:
            returnBook();
            break;
        case 6:
            printf("\\nExiting program...\\n");
            break;
        default:
            printf("\\nInvalid choice!\\n");
        }
    } while (choice != 6);

    free(books);
    return 0;
}`
  },
  {
    id: "dsa-a2",
    category: "dsa-a",
    categoryLabel: "DSA Part A",
    number: "Part A - 2",
    title: "Sparse Matrix (Triplet, Addition & Transpose)",
    lang: "c",
    filename: "part_a_prog2.c",
    description: "Read and display sparse matrices in normal and triplet form, perform addition of two sparse matrices, and compute the transpose of a sparse matrix.",
    code: `#include <stdio.h>
#define MAX 50

struct Term
{
    int row;
    int col;
    int value;
};

/* Read sparse matrix in triplet form */
void readSparse(struct Term a[])
{
    int i, rows, cols, n;
    printf("Enter number of rows and columns: ");
    scanf("%d %d", &rows, &cols);
    printf("Enter number of non-zero elements: ");
    scanf("%d", &n);

    a[0].row = rows;
    a[0].col = cols;
    a[0].value = n;

    printf("Enter row, column and value of each non-zero element:\\n");
    for (i = 1; i <= n; i++)
    {
        scanf("%d %d %d", &a[i].row, &a[i].col, &a[i].value);
    }
}

/* Display normal matrix */
void displayMatrix(struct Term a[])
{
    int i, j, k = 1;
    printf("\\n");
    for (i = 0; i < a[0].row; i++)
    {
        for (j = 0; j < a[0].col; j++)
        {
            if (k <= a[0].value && a[k].row == i && a[k].col == j)
            {
                printf("%d\\t", a[k].value);
                k++;
            }
            else
            {
                printf("0\\t");
            }
        }
        printf("\\n");
    }
}

/* Display sparse matrix in triplet form */
void displaySparse(struct Term a[])
{
    int i;
    printf("\\nRow\\tColumn\\tValue\\n");
    for (i = 0; i <= a[0].value; i++)
    {
        printf("%d\\t%d\\t%d\\n", a[i].row, a[i].col, a[i].value);
    }
}

/* Transpose of sparse matrix */
void transpose(struct Term a[], struct Term t[])
{
    int i, j, k = 1;
    t[0].row = a[0].col;
    t[0].col = a[0].row;
    t[0].value = a[0].value;

    for (i = 0; i < a[0].col; i++)
    {
        for (j = 1; j <= a[0].value; j++)
        {
            if (a[j].col == i)
            {
                t[k].row = a[j].col;
                t[k].col = a[j].row;
                t[k].value = a[j].value;
                k++;
            }
        }
    }
}

/* Addition of two sparse matrices */
void addSparse(struct Term a[], struct Term b[], struct Term sum[])
{
    int i = 1, j = 1, k = 1;
    int value;

    if (a[0].row != b[0].row || a[0].col != b[0].col)
    {
        printf("\\nMatrix addition not possible!\\n");
        sum[0].value = 0;
        return;
    }

    sum[0].row = a[0].row;
    sum[0].col = a[0].col;

    while (i <= a[0].value && j <= b[0].value)
    {
        if (a[i].row < b[j].row || (a[i].row == b[j].row && a[i].col < b[j].col))
        {
            sum[k++] = a[i++];
        }
        else if (b[j].row < a[i].row || (a[i].row == b[j].row && b[j].col < a[i].col))
        {
            sum[k++] = b[j++];
        }
        else
        {
            value = a[i].value + b[j].value;
            if (value != 0)
            {
                sum[k].row = a[i].row;
                sum[k].col = a[i].col;
                sum[k].value = value;
                k++;
            }
            i++;
            j++;
        }
    }

    while (i <= a[0].value)
        sum[k++] = a[i++];
    while (j <= b[0].value)
        sum[k++] = b[j++];

    sum[0].value = k - 1;
}

int main()
{
    struct Term A[MAX], B[MAX], Sum[MAX], T[MAX];

    printf("Enter details of Matrix A\\n");
    readSparse(A);
    printf("\\nMatrix A:");
    displayMatrix(A);
    printf("\\nMatrix A in sparse form:");
    displaySparse(A);

    printf("\\nEnter details of Matrix B\\n");
    readSparse(B);
    printf("\\nMatrix B:");
    displayMatrix(B);
    printf("\\nMatrix B in sparse form:");
    displaySparse(B);

    /* Addition */
    addSparse(A, B, Sum);
    if (Sum[0].value != 0)
    {
        printf("\\nAddition of A and B:");
        displayMatrix(Sum);
        printf("\\nAddition in sparse form:");
        displaySparse(Sum);
    }

    /* Transpose */
    transpose(A, T);
    printf("\\nTranspose of Matrix A:");
    displayMatrix(T);
    printf("\\nTranspose in sparse form:");
    displaySparse(T);

    return 0;
}`
  },
  {
    id: "dsa-a3",
    category: "dsa-a",
    categoryLabel: "DSA Part A",
    number: "Part A - 3",
    title: "Stack Operations (Array Implementation)",
    lang: "c",
    filename: "part_a_prog3.c",
    description: "Menu-driven C program for Stack of Integers (MAX = 20) supporting Push, Pop, Overflow/Underflow demonstration, and Display.",
    code: `#include <stdio.h>
#define MAX 20

int stack[MAX];
int top = -1;

/* Push an element */
void push()
{
    int item;
    if (top == MAX - 1)
    {
        printf("\\nStack Overflow!\\n");
        return;
    }
    printf("Enter element to push: ");
    scanf("%d", &item);
    top++;
    stack[top] = item;
    printf("%d pushed into stack.\\n", item);
}

/* Pop an element */
void pop()
{
    if (top == -1)
    {
        printf("\\nStack Underflow!\\n");
        return;
    }
    printf("%d popped from stack.\\n", stack[top]);
    top--;
}

/* Display stack */
void display()
{
    int i;
    if (top == -1)
    {
        printf("\\nStack is empty.\\n");
        return;
    }
    printf("\\nStack elements are:\\n");
    for (i = top; i >= 0; i--)
    {
        printf("%d\\n", stack[i]);
    }
    printf("Top = %d\\n", top);
}

int main()
{
    int choice;
    do
    {
        printf("\\n========== STACK MENU ==========");
        printf("\\n1. Push");
        printf("\\n2. Pop");
        printf("\\n3. Display Stack");
        printf("\\n4. Exit");
        printf("\\nEnter your choice: ");
        scanf("%d", &choice);

        switch (choice)
        {
        case 1:
            push();
            break;
        case 2:
            pop();
            break;
        case 3:
            display();
            break;
        case 4:
            printf("\\nExiting program...\\n");
            break;
        default:
            printf("\\nInvalid choice!\\n");
        }
    } while (choice != 4);

    return 0;
}`
  },
  {
    id: "dsa-a4",
    category: "dsa-a",
    categoryLabel: "DSA Part A",
    number: "Part A - 4",
    title: "Printer Queue Simulation (Linear Queue)",
    lang: "c",
    filename: "part_a_prog4.c",
    description: "Simulate a Printer Queue using a Queue data structure: add print job, process print job, display waiting job count, and handle overflow/underflow.",
    code: `#include <stdio.h>
#define MAX 20

int queue[MAX];
int front = -1;
int rear = -1;

/* Add a print job */
void addJob()
{
    int job;
    if (rear == MAX - 1)
    {
        printf("\\nQueue Overflow! Cannot add more print jobs.\\n");
        return;
    }
    printf("Enter Print Job ID: ");
    scanf("%d", &job);
    if (front == -1)
        front = 0;
    rear++;
    queue[rear] = job;
    printf("Print job %d added successfully.\\n", job);
}

/* Process a print job */
void processJob()
{
    if (front == -1 || front > rear)
    {
        printf("\\nQueue Underflow! No print jobs waiting.\\n");
        return;
    }
    printf("Processing Print Job %d...\\n", queue[front]);
    front++;
    /* Reset queue when it becomes empty */
    if (front > rear)
    {
        front = -1;
        rear = -1;
    }
}

/* Display number of waiting jobs */
void displayCount()
{
    if (front == -1)
    {
        printf("\\nNumber of print jobs waiting: 0\\n");
    }
    else
    {
        printf("\\nNumber of print jobs waiting: %d\\n", rear - front + 1);
    }
}

int main()
{
    int choice;
    do
    {
        printf("\\n========== PRINTER QUEUE ==========");
        printf("\\n1. Add Print Job");
        printf("\\n2. Process Print Job");
        printf("\\n3. Display Number of Waiting Jobs");
        printf("\\n4. Exit");
        printf("\\nEnter your choice: ");
        scanf("%d", &choice);

        switch (choice)
        {
        case 1:
            addJob();
            break;
        case 2:
            processJob();
            break;
        case 3:
            displayCount();
            break;
        case 4:
            printf("\\nExiting program...\\n");
            break;
        default:
            printf("\\nInvalid choice!\\n");
        }
    } while (choice != 4);

    return 0;
}`
  },
  {
    id: "dsa-a5",
    category: "dsa-a",
    categoryLabel: "DSA Part A",
    number: "Part A - 5",
    title: "Polynomial Addition (Singly Circular Linked List)",
    lang: "c",
    filename: "part_a_prog5.c",
    description: "Represent and add two polynomials POLY1 and POLY2 using a Singly Circular Linked List (SCLL) with header nodes, storing the result in POLYSUM.",
    code: `#include <stdio.h>
#include <stdlib.h>

struct node
{
    int coeff, power;
    struct node *next;
};

/* Create header node */
struct node* create()
{
    struct node *head;
    head = (struct node*)malloc(sizeof(struct node));
    head->next = head;
    return head;
}

/* Insert a term */
void insert(struct node *head, int c, int p)
{
    struct node *newnode, *temp;
    newnode = (struct node*)malloc(sizeof(struct node));
    newnode->coeff = c;
    newnode->power = p;
    temp = head;
    while (temp->next != head)
        temp = temp->next;
    newnode->next = head;
    temp->next = newnode;
}

void read(struct node *head)
{
    int degree, i, c;
    printf("Enter degree: ");
    scanf("%d", &degree);
    for (i = degree; i >= 0; i--)
    {
        printf("Coefficient of x^%d: ", i);
        scanf("%d", &c);
        if (c != 0)
            insert(head, c, i);
    }
}

void display(struct node *head)
{
    struct node *temp = head->next;
    while (temp != head)
    {
        printf("%dx^%d", temp->coeff, temp->power);
        if (temp->next != head)
            printf(" + ");
        temp = temp->next;
    }
    printf("\\n");
}

/* Add two polynomials */
struct node* add(struct node *p1, struct node *p2)
{
    struct node *sum = create();
    struct node *a = p1->next;
    struct node *b = p2->next;

    while (a != p1 && b != p2)
    {
        if (a->power == b->power)
        {
            insert(sum, a->coeff + b->coeff, a->power);
            a = a->next;
            b = b->next;
        }
        else if (a->power > b->power)
        {
            insert(sum, a->coeff, a->power);
            a = a->next;
        }
        else
        {
            insert(sum, b->coeff, b->power);
            b = b->next;
        }
    }

    while (a != p1)
    {
        insert(sum, a->coeff, a->power);
        a = a->next;
    }
    while (b != p2)
    {
        insert(sum, b->coeff, b->power);
        b = b->next;
    }

    return sum;
}

int main()
{
    struct node *POLY1, *POLY2, *POLYSUM;
    POLY1 = create();
    POLY2 = create();

    printf("\\nEnter POLY1\\n");
    read(POLY1);
    printf("\\nEnter POLY2\\n");
    read(POLY2);

    printf("\\nPOLY1 = ");
    display(POLY1);
    printf("POLY2 = ");
    display(POLY2);

    POLYSUM = add(POLY1, POLY2);
    printf("POLYSUM = ");
    display(POLYSUM);

    return 0;
}`
  },
  {
    id: "dsa-a6",
    category: "dsa-a",
    categoryLabel: "DSA Part A",
    number: "Part A - 6",
    title: "Binary Tree & Traversals (Preorder, Inorder, Postorder)",
    lang: "c",
    filename: "part_a_prog6.c",
    description: "Menu-driven C program to create a Binary Tree and display its Preorder, Inorder, and Postorder traversals.",
    code: `#include <stdio.h>
#include <stdlib.h>

struct node
{
    int data;
    struct node *left;
    struct node *right;
};

/* Create a new node */
struct node* newNode(int data)
{
    struct node *temp;
    temp = (struct node*)malloc(sizeof(struct node));
    temp->data = data;
    temp->left = NULL;
    temp->right = NULL;
    return temp;
}

/* Insert an element */
struct node* insert(struct node *root, int data)
{
    if (root == NULL)
        return newNode(data);
    if (data < root->data)
        root->left = insert(root->left, data);
    else
        root->right = insert(root->right, data);
    return root;
}

/* Create Binary Tree */
struct node* createTree()
{
    struct node *root = NULL;
    int n, i, data;
    printf("Enter number of elements: ");
    scanf("%d", &n);
    printf("Enter elements: ");
    for (i = 0; i < n; i++)
    {
        scanf("%d", &data);
        root = insert(root, data);
    }
    return root;
}

/* Preorder: Root Left Right */
void preorder(struct node *root)
{
    if (root != NULL)
    {
        printf("%d ", root->data);
        preorder(root->left);
        preorder(root->right);
    }
}

/* Inorder: Left Root Right */
void inorder(struct node *root)
{
    if (root != NULL)
    {
        inorder(root->left);
        printf("%d ", root->data);
        inorder(root->right);
    }
}

/* Postorder: Left Right Root */
void postorder(struct node *root)
{
    if (root != NULL)
    {
        postorder(root->left);
        postorder(root->right);
        printf("%d ", root->data);
    }
}

int main()
{
    struct node *root = NULL;
    int choice;
    do
    {
        printf("\\n\\n========== BINARY TREE MENU ==========");
        printf("\\n1. Create Binary Tree");
        printf("\\n2. Display Preorder");
        printf("\\n3. Display Inorder");
        printf("\\n4. Display Postorder");
        printf("\\n5. Exit");
        printf("\\nEnter your choice: ");
        scanf("%d", &choice);

        switch (choice)
        {
        case 1:
            root = createTree();
            printf("Binary Tree created successfully.\\n");
            break;
        case 2:
            printf("Preorder: ");
            preorder(root);
            printf("\\n");
            break;
        case 3:
            printf("Inorder: ");
            inorder(root);
            printf("\\n");
            break;
        case 4:
            printf("Postorder: ");
            postorder(root);
            printf("\\n");
            break;
        case 5:
            printf("Exiting...\\n");
            break;
        default:
            printf("Invalid choice!\\n");
        }
    } while (choice != 5);

    return 0;
}`
  },
  {
    id: "dsa-b1",
    category: "dsa-b",
    categoryLabel: "DSA Part B",
    number: "Part B - 1",
    title: "Infix to Postfix Conversion & Bracket Validation",
    lang: "c",
    filename: "part_b_prog1.c",
    description: "Read an infix expression with alphanumeric operands, operators (+, -, *, /, %, ^), and brackets (), {}, [], validate bracket nesting & syntax, and convert to postfix.",
    code: `#include <stdio.h>
#include <ctype.h>
#include <string.h>
#define MAX 100

char stack[MAX];
int top = -1;

void push(char ch)
{
    stack[++top] = ch;
}

char pop()
{
    return stack[top--];
}

char peek()
{
    return stack[top];
}

int precedence(char ch)
{
    if (ch == '^')
        return 3;
    if (ch == '*' || ch == '/' || ch == '%')
        return 2;
    if (ch == '+' || ch == '-')
        return 1;
    return 0;
}

int isOpening(char ch)
{
    return ch == '(' || ch == '{' || ch == '[';
}

int isClosing(char ch)
{
    return ch == ')' || ch == '}' || ch == ']';
}

int matching(char open, char close)
{
    return (open == '(' && close == ')') ||
           (open == '{' && close == '}') ||
           (open == '[' && close == ']');
}

int main()
{
    char infix[MAX], postfix[MAX];
    int i, k = 0;
    char ch;

    printf("Enter infix expression: ");
    scanf("%s", infix);

    /* Validation and conversion */
    top = -1;
    for (i = 0; infix[i] != '\\0'; i++)
    {
        ch = infix[i];

        /* Operand */
        if (isalnum(ch))
        {
            postfix[k++] = ch;
        }
        /* Opening bracket */
        else if (isOpening(ch))
        {
            push(ch);
        }
        /* Closing bracket */
        else if (isClosing(ch))
        {
            if (top == -1 || !matching(peek(), ch))
            {
                printf("Invalid Expression\\n");
                return 0;
            }
            while (top != -1 && !isOpening(peek()))
                postfix[k++] = pop();
            pop(); /* remove opening bracket */
        }
        /* Operator */
        else if (ch == '+' || ch == '-' || ch == '*' || ch == '/' || ch == '%' || ch == '^')
        {
            /* Operator must have operands on both sides */
            if (i == 0 || infix[i + 1] == '\\0' || isOpening(infix[i + 1]) || isClosing(infix[i - 1]))
            {
                printf("Invalid Expression\\n");
                return 0;
            }
            while (top != -1 && !isOpening(peek()) && precedence(peek()) >= precedence(ch))
            {
                postfix[k++] = pop();
            }
            push(ch);
        }
        else
        {
            printf("Invalid Character\\n");
            return 0;
        }
    }

    /* Check remaining brackets */
    while (top != -1)
    {
        if (isOpening(peek()))
        {
            printf("Invalid Expression\\n");
            return 0;
        }
        postfix[k++] = pop();
    }

    postfix[k] = '\\0';
    printf("Valid Infix Expression\\n");
    printf("Postfix Expression: %s\\n", postfix);

    return 0;
}`
  },
  {
    id: "dsa-b2",
    category: "dsa-b",
    categoryLabel: "DSA Part B",
    number: "Part B - 2",
    title: "Student Record Management (Singly Linked List)",
    lang: "c",
    filename: "part_b_prog2.c",
    description: "Menu-driven C program using a Singly Linked List to create student records, display all, filter by semester, insert after a given student's name, and delete by USN.",
    code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct student
{
    char usn[20];
    char name[30];
    int sem;
    char dept[20];
    struct student *next;
};

struct student *head = NULL;

/* Create and insert at end */
void create()
{
    struct student *newnode, *temp;
    newnode = (struct student *)malloc(sizeof(struct student));
    printf("Enter USN: ");
    scanf("%s", newnode->usn);
    printf("Enter Name: ");
    scanf("%s", newnode->name);
    printf("Enter Semester: ");
    scanf("%d", &newnode->sem);
    printf("Enter Department: ");
    scanf("%s", newnode->dept);
    newnode->next = NULL;

    if (head == NULL)
        head = newnode;
    else
    {
        temp = head;
        while (temp->next != NULL)
            temp = temp->next;
        temp->next = newnode;
    }
    printf("Student added successfully!\\n");
}

/* Display all students */
void display()
{
    struct student *temp = head;
    if (head == NULL)
    {
        printf("No records found.\\n");
        return;
    }
    printf("\\nUSN\\tName\\tSem\\tDepartment\\n");
    while (temp != NULL)
    {
        printf("%s\\t%s\\t%d\\t%s\\n", temp->usn, temp->name, temp->sem, temp->dept);
        temp = temp->next;
    }
}

/* Display students of a given semester */
void displaySemester()
{
    struct student *temp = head;
    int sem, found = 0;
    printf("Enter semester: ");
    scanf("%d", &sem);
    while (temp != NULL)
    {
        if (temp->sem == sem)
        {
            printf("%s\\t%s\\t%d\\t%s\\n", temp->usn, temp->name, temp->sem, temp->dept);
            found = 1;
        }
        temp = temp->next;
    }
    if (found == 0)
        printf("No students found in this semester.\\n");
}

/* Insert after a given student's name */
void insertAfter()
{
    struct student *temp = head;
    struct student *newnode;
    char name[30];
    printf("Enter student's name: ");
    scanf("%s", name);
    while (temp != NULL)
    {
        if (strcmp(temp->name, name) == 0)
            break;
        temp = temp->next;
    }
    if (temp == NULL)
    {
        printf("Student not found.\\n");
        return;
    }
    newnode = (struct student *)malloc(sizeof(struct student));
    printf("Enter USN: ");
    scanf("%s", newnode->usn);
    printf("Enter Name: ");
    scanf("%s", newnode->name);
    printf("Enter Semester: ");
    scanf("%d", &newnode->sem);
    printf("Enter Department: ");
    scanf("%s", newnode->dept);
    newnode->next = temp->next;
    temp->next = newnode;
    printf("Student inserted successfully!\\n");
}

/* Delete based on USN */
void deleteStudent()
{
    struct student *temp = head;
    struct student *prev = NULL;
    char usn[20];
    printf("Enter USN to delete: ");
    scanf("%s", usn);
    while (temp != NULL)
    {
        if (strcmp(temp->usn, usn) == 0)
            break;
        prev = temp;
        temp = temp->next;
    }
    if (temp == NULL)
    {
        printf("Student not found.\\n");
        return;
    }
    if (prev == NULL)
        head = temp->next;
    else
        prev->next = temp->next;
    free(temp);
    printf("Student deleted successfully!\\n");
}

int main()
{
    int choice;
    while (1)
    {
        printf("\\n--- STUDENT RECORD MENU ---\\n");
        printf("1. Create Student Record\\n");
        printf("2. Display All Records\\n");
        printf("3. Display by Semester\\n");
        printf("4. Insert After Name\\n");
        printf("5. Delete by USN\\n");
        printf("6. Exit\\n");
        printf("Enter your choice: ");
        scanf("%d", &choice);

        switch (choice)
        {
        case 1:
            create();
            break;
        case 2:
            display();
            break;
        case 3:
            displaySemester();
            break;
        case 4:
            insertAfter();
            break;
        case 5:
            deleteStudent();
            break;
        case 6:
            exit(0);
        default:
            printf("Invalid choice!\\n");
        }
    }
    return 0;
}`
  }
];
