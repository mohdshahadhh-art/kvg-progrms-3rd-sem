const JAVA_PROGRAMS = [
  {
    "id": "java-1",
    "category": "java",
    "categoryLabel": "Java Lab",
    "number": "Java 1",
    "title": "Matrix Addition (Order N)",
    "lang": "java",
    "filename": "Program1.java",
    "description": "1. Develop a Java program to add TWO matrices of suitable order N.",
    "code": "package matrixaddition;\nimport java.util.Scanner;\npublic class Matrixaddition {\n    public static void main (String[] args)\n    {\n       Scanner sc=new Scanner(System.in);\n       System.out.print(\"enter the size of the matrix\");\n        int n = sc.nextInt();\n        int[][] a = new int[n][n];\n        int[][] b = new int[n][n];\n        int[][] sum = new int[n][n];\n        System.out.println(\"Enter all the elements of first matrix:\");\n        for (int i = 0; i < n; i++)\n        {\n            for (int j = 0; j < n; j++)\n            {\n                a[i][j] = sc.nextInt();\n            }\n        }\n\n        //Initialize the second matrix\n        System.out.println(\"Enter  the elements of second matrix:\");\n            for (int i = 0; i < n; i++)\n            {\n                for (int j = 0; j < n; j++)\n                {\n                    b[i][j] = sc.nextInt();\n                }\n            }\n        // Add the matrices\n        for (int i = 0; i < n; i++)\n            {\n            for (int j = 0; j < n; j++)\n            {\n              sum[i][j] = a[i][j] + b[i][j];\n            }\n        }\n        // Print the result\n        System.out.println (\"Sum of matrices is: \");\n        for (int i = 0; i < n; i++)\n            {\n            for (int j = 0; j < n; j++)\n                {\n                  System.out.print (sum[i][j] + \" \");\n                }\n            System.out.println ();\n            }\n        }\n}"
  },
  {
    "id": "java-2",
    "category": "java",
    "categoryLabel": "Java Lab",
    "number": "Java 2",
    "title": "Stack Operations (Max 10)",
    "lang": "java",
    "filename": "Program2.java",
    "description": "2. Develop a stack class to hold a maximum of 10 integers with suitable methods. Develop a Java main method to illustrate Stack operations.",
    "code": "package stack;\nimport java.util.Scanner;\nclass Stack\n{\nint s[]=new int[10]; int top= -1;\nint size=3;\n    void push(int i)\n    {\n        if(top==size-1)\n            System.out.println(\"Stack Overflow\");\n        else\n        {\n            s[++top] = i;\n        }\n    }\n    void pop( )\n    {\n        if (top == -1)\n        {\n            System.out.println(\"Stack Underflow\");\n        }\n        else\n        {\n            System.out.println(\" Popped Element= \" + s[top]);\n            top--;\n        }\n    }\n    void display( )\n    {\n        if(top == -1)\n        {\n         System.out.println(\"Stack is Empty\\n\");\n        }\n        else\n        {\n            System.out.println(\"Stack Elements are:\\n\");\n            for (int i = top; i >= 0; i--)\n            System.out.println(s[i]);\n        }\n    }\n}\n\n\n\n\n\npublic class StackDemo {\n\n    public static void main(String args[])\n{\nScanner scan = new Scanner(System.in);\nStack stk = new Stack();\nfor(;;)\n{\n    System.out.println(\"\\n---Stack Operations---\");\n    System.out.println(\"1. Push\");\n    System.out.println(\"2. Pop\");\n    System.out.println(\"3. Display\");\n    System.out.println(\"4. Exit\");\n    System.out.println(\"Enter your choice:\\n\");\n    int choice = scan.nextInt();\n    switch (choice)\n    {\n        case 1 :\n        System.out.println(\"Enter the elementto push\");\n        stk.push(scan.nextInt());\n        break;\n        case 2 : stk.pop();\n        break;\n        case 3 : stk.display();\n        break;\n        case 4 : System.exit(0);\n        default :\n        System.out.println(\"Invalid Choice\\n\");\n        break;\n    }\n}\n}\n    \n}"
  },
  {
    "id": "java-3",
    "category": "java",
    "categoryLabel": "Java Lab",
    "number": "Java 3",
    "title": "Student Class & Details",
    "lang": "java",
    "filename": "Program3.java",
    "description": "3. Create a Java class called Student with the USN,Name,Branch,Phone details as variables within it. Write a Java program to create N Student objects and print the USN, Name, Branch, and Phone of these objects with suitable headings.",
    "code": "package studentdetails;\nimport java.util.Scanner;\n\nclass Student {\n    String usn;\n    String name;\n    String branch;\n    String phone;\n\n    // Constructor\n    Student(String usn, String name, String branch, String phone) {\n        this.usn = usn;\n        this.name = name;\n        this.branch = branch;\n        this.phone = phone;\n    }\n\n    // Method to display student details\n    void display() {\n        System.out.printf(\"%-15s %-20s %-15s %-15s\\n\", usn, name, branch, phone);\n    }\n}\n\npublic class StudentDetails {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        System.out.print(\"Enter number of students: \");\n        int n = sc.nextInt();\n        sc.nextLine(); // consume newline\n\n        Student[] students = new Student[n];\n\n        // Input student details\n        for (int i = 0; i < n; i++) {\n            System.out.println(\"\\nEnter details of Student \" + (i + 1) + \":\");\n            System.out.print(\"USN: \");\n            String usn = sc.nextLine();\n            System.out.print(\"Name: \");\n            String name = sc.nextLine();\n            System.out.print(\"Branch: \");\n            String branch = sc.nextLine();\n            System.out.print(\"Phone: \");\n            String phone = sc.nextLine();\n\n            students[i] = new Student(usn, name, branch, phone);\n        }\n\n        // Print student details\n        System.out.println(\"\\n--- Student Details ---\");\n        System.out.printf(\"%-15s %-20s %-15s %-15s\\n\", \"USN\", \"Name\", \"Branch\", \"Phone\");\n        System.out.println(\"---------------------------------------------------------------\");\n        for (Student s : students) {\n            s.display();\n        }\n\n        sc.close();\n    }\n}"
  },
  {
    "id": "java-4",
    "category": "java",
    "categoryLabel": "Java Lab",
    "number": "Java 4",
    "title": "Shape Polymorphism (Circle, Triangle, Square)",
    "lang": "java",
    "filename": "Program4.java",
    "description": "4. Develop a Java program to create a class named Shape. Create three sub classes, namely: circle, triangle and square. Each class has two member functions named draw and erase. Demonstrate the concepts of polymorphism by developing appropriate methods, defining member data, and implementing the main program.",
    "code": "// Base class\n    class Shape {\n    String name;               // member data\n\n    Shape(String name) {\n        this.name = name;\n    }\n\n    void draw() {\n        System.out.println(\"Drawing a generic shape\");\n    }\n\n    void erase() {\n        System.out.println(\"Erasing a generic shape\");\n    }\n}\n\n// Subclass Circle\nclass Circle extends Shape {\n    double radius;  // member data\n\n    Circle(double radius) {\n        super(\"Circle\");\n        this.radius = radius;\n    }\n\n    @Override\n    void draw() {\n        System.out.println(\"Drawing a \" + name + \" with radius \" + radius);\n    }\n\n    @Override\n    void erase() {\n        System.out.println(\"Erasing the \" + name);\n    }\n}\n\n// Subclass Triangle\nclass Triangle extends Shape {\n    double base, height;  // member data\n\n    Triangle(double base, double height) {\n        super(\"Triangle\");\n        this.base = base;\n        this.height = height;\n    }\n\n    @Override\n    void draw() {\n        System.out.println(\"Drawing a \" + name + \" with base \" + base + \" and height \" + height);\n    }\n\n    @Override\n    void erase() {\n        System.out.println(\"Erasing the \" + name);\n    }\n}\n\n// Subclass Square\nclass Square extends Shape {\n    double side;  // member data\n\n    Square(double side) {\n        super(\"Square\");\n        this.side = side;\n    }\n\n    @Override\n    void draw() {\n        System.out.println(\"Drawing a \" + name + \" with side \" + side);\n    }\n\n    @Override\n    void erase() {\n        System.out.println(\"Erasing the \" + name);\n    }\n}\n\n// Main class to demonstrate polymorphism\npublic class PolymorphismDemo {\n    public static void main(String[] args) {\n        // Base class reference pointing to different subclass objects\n        Shape s;\n\n        s = new Circle(5.0);\n        s.draw();\n        s.erase();\n\n        s = new Triangle(4.0, 3.0);\n        s.draw();\n        s.erase();\n\n        s = new Square(6.0);\n        s.draw();\n        s.erase();\n    }\n}"
  },
  {
    "id": "java-5",
    "category": "java",
    "categoryLabel": "Java Lab",
    "number": "Java 5",
    "title": "Resizable Interface & Rectangle",
    "lang": "java",
    "filename": "Program5.java",
    "description": "5. Develop a Java program to create an interface Resizable with methods resizeWidth(int width) and resizeHeight(int height) that allow an object to be resized. Create a class Rectangle that implements the Resizable interface and implements the resize methods. Package resizedemo; interface Resizable { void resizeWidth(int width); void resizeHeight(int height); }",
    "code": "class Rectangle implements Resizable {\n    int width;\n    int height;\n\n    Rectangle(int width, int height) \n{\n        this.width = width;\n        this.height = height;\n    }\n\n    public void resizeWidth(int width)\n {\n        this.width = width;\n    }\n\n    public void resizeHeight(int height)\n {\n        this.height = height;\n    }\n\n    void display() \n{\n        System.out.println(\"Width is : \" + width);\n        System.out.println(\"Height is : \" + height);\n    }\n}\n\npublic class Resizedemo {\n    public static void main(String[] args) {\n        Rectangle r = new Rectangle(10, 5);\n\n        System.out.println(\"Original Rectangle:\");\n        r.display();\n\n        r.resizeWidth(20);\n        r.resizeHeight(15);\n\n        System.out.println(\"\\nResized Rectangle:\");\n        r.display();\n    }\n}"
  },
  {
    "id": "java-6",
    "category": "java",
    "categoryLabel": "Java Lab",
    "number": "Java 6",
    "title": "Custom Package (MyPack)",
    "lang": "java",
    "filename": "Program6.java",
    "description": "6. Develop a Java program to create a package named mypack and import & implement it in a suitable class.",
    "code": "// Create a package and name it as MyPack. \n// Create a java class as Hello.java in Mypack \n\npackage MyPack;\n public class Hello \n{\n public void display() \n{\n System.out.println(\"Hello from MyPack!\");\n }\n }\n\n\n // Create a java file as PackeageDemo.java in your regular folder.\n\n import MyPack.Hello; \npublic class PackageDemo \n{\n public static void main(String[] args) \n{\n Hello h = new Hello(); \nh.display(); \n}\n }"
  },
  {
    "id": "java-7",
    "category": "java",
    "categoryLabel": "Java Lab",
    "number": "Java 7",
    "title": "User-Defined Exception (DivisionByZero)",
    "lang": "java",
    "filename": "Program7.java",
    "description": "",
    "code": "import java.util.Scanner;\n\n// User-defined exception class\nclass DivisionByZeroException extends Exception {\n    public DivisionByZeroException(String message) {\n        super(message);\n    }\n}\n\npublic class DivisionDemo {\n    public static void main(String[] args)\n {\n        Scanner sc = new Scanner(System.in);\n\n        try {\n            System.out.print(\"Enter numerator: \");\n            int num = sc.nextInt();\n\n            System.out.print(\"Enter denominator: \");\n            int den = sc.nextInt();\n\n            // Throwing custom exception\n            if (den == 0) {\n                throw new DivisionByZeroException(  \"Error: Division by zero is not allowed );\n            }\n\n            int result = num / den;\n            System.out.println(\"Result = \" + result);\n        }\n        catch (DivisionByZeroException e) {\n            System.out.println(\"Caught Exception: \" + e.getMessage());\n        }\n        finally {\n            System.out.println(\"Finally block executed.\");\n        }\n\n        sc.close();\n    }\n}"
  },
  {
    "id": "java-8",
    "category": "java",
    "categoryLabel": "Java Lab",
    "number": "Java 8",
    "title": "Multithreading (MyThread with super)",
    "lang": "java",
    "filename": "Program8.java",
    "description": "8. Develop a program to create a class MyThread with a class constructor, call the base class constructor, using super and start the thread. The run method of the class starts after this. It can be observed that both main thread and created child thread are executed concurrently.",
    "code": "class MyThread extends Thread {\n  // Constructor\n    MyThread() {\n        // Calling base class constructor\n        super(\"Child Thread\");\n        System.out.println(\"Child Thread Created: \" + this);\n        \n        // Starting the thread\n        start();\n    }\n\n    // Thread execution starts here\n    public void run() {\n        try {\n            for (int i = 1; i <= 5; i++) {\n                System.out.println(\"Child Thread: \" + i);\n                Thread.sleep(500);\n            }\n        } catch (InterruptedException e) {\n            System.out.println(\"Child Thread Interrupted\");\n        }\n\n        System.out.println(\"Child Thread Exiting\");\n    }\n}\n\n// Main class\npublic class ThreadDemo {\n    public static void main(String[] args) {\n\n        // Create child thread\n        new MyThread();\n\n        try {\n            for (int i = 1; i <= 5; i++) {\n                System.out.println(\"Main Thread: \" + i);\n                Thread.sleep(1000);\n            }\n        } catch (InterruptedException e) {\n            System.out.println(\"Main Thread Interrupted\");\n        }\n\n        System.out.println(\"Main Thread Exiting\");\n    }\n}"
  },
  {
    "id": "java-9",
    "category": "java",
    "categoryLabel": "Java Lab",
    "number": "Java 9",
    "title": "Department Enum (valueOf)",
    "lang": "java",
    "filename": "Program9.java",
    "description": "9. Develop a Java program using an enumeration called Department containing CSE, ISE, ECE, and MECH. Accept a department name as input and display the selected department using valueOf().",
    "code": "import java.util.Scanner;\n\n// Enum declaration\nenum Department {\n    CSE, ISE, ECE, MECH\n}\n\npublic class DepartmentDemo {\n    public static void main(String[] args) {\n\n        Scanner sc = new Scanner(System.in);\n\n        System.out.print(\"Enter Department (CSE/ISE/ECE/MECH): \");\n        String deptName = sc.nextLine();\n\n        try {\n            // Convert String to Enum using valueOf()\n            Department dept = Department.valueOf(deptName.toUpperCase());\n\n            System.out.println(\"Selected Department: \" + dept);\n        } catch (IllegalArgumentException e) {\n            System.out.println(\"Invalid Department Name\");\n        }\n\n        sc.close();\n    }\n}"
  },
  {
    "id": "java-10",
    "category": "java",
    "categoryLabel": "Java Lab",
    "number": "Java 10",
    "title": "Wrapper Classes & Autoboxing (Marks)",
    "lang": "java",
    "filename": "Program10.java",
    "description": "10. Develop a Java program to read the marks of three subjects as strings, convert them into wrapper objects, calculate the total and average using autoboxing/unboxing and display the result.",
    "code": "import java.util.Scanner;\n\npublic class MarksCalculator {\n    public static void main(String[] args) {\n\n        Scanner sc = new Scanner(System.in);\n\n        // Read marks as strings\n        System.out.print(\"Enter marks of Subject 1: \");\n        String s1 = sc.nextLine();\n\n        System.out.print(\"Enter marks of Subject 2: \");\n        String s2 = sc.nextLine();\n\n        System.out.print(\"Enter marks of Subject 3: \");\n        String s3 = sc.nextLine();\n\n        // Convert strings to Integer wrapper objects\n        Integer mark1 = Integer.valueOf(s1);\n        Integer mark2 = Integer.valueOf(s2);\n        Integer mark3 = Integer.valueOf(s3);\n\n        // Unboxing occurs during arithmetic operations\n        int total = mark1 + mark2 + mark3;\n\n        // Autoboxing\n        Integer totalMarks = total;\n\n        double average = totalMarks / 3.0;\n\n        // Display results\n        System.out.println(\"\\nTotal Marks = \" + totalMarks);\n        System.out.println(\"Average Marks = \" + average);\n\n        sc.close();\n    }\n}"
  }
];
