const mongoose = require('mongoose');
const { pgPool, connectMongoDB } = require('../config/db');
const Assignment = require('../models/Assignment');
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });

const assignments = [
    {
        title: 'Employee Directory Lookup',
        description: 'Query employee records to find specific information from the company directory.',
        difficulty: 'Easy',
        category: 'SELECT Basics',
        question:
            'Write a SQL query to retrieve the first name, last name, and salary of all employees in the "Engineering" department, ordered by salary in descending order.',
        expectedOutput: 'A table with first_name, last_name, salary columns filtered by Engineering department.',
        hint: 'Think about SELECT, WHERE, and ORDER BY clauses.',
        tables: [
            {
                tableName: 'employees',
                columns: [
                    { name: 'id', type: 'SERIAL', constraints: 'PRIMARY KEY' },
                    { name: 'first_name', type: 'VARCHAR(50)', constraints: 'NOT NULL' },
                    { name: 'last_name', type: 'VARCHAR(50)', constraints: 'NOT NULL' },
                    { name: 'email', type: 'VARCHAR(100)', constraints: 'UNIQUE' },
                    { name: 'department', type: 'VARCHAR(50)', constraints: '' },
                    { name: 'salary', type: 'DECIMAL(10,2)', constraints: '' },
                    { name: 'hire_date', type: 'DATE', constraints: '' },
                ],
                sampleData: [
                    [1, 'Alice', 'Johnson', 'alice@company.com', 'Engineering', 95000, '2021-03-15'],
                    [2, 'Bob', 'Smith', 'bob@company.com', 'Engineering', 88000, '2020-07-22'],
                    [3, 'Carol', 'Williams', 'carol@company.com', 'Marketing', 72000, '2022-01-10'],
                    [4, 'David', 'Brown', 'david@company.com', 'Engineering', 105000, '2019-11-05'],
                    [5, 'Eve', 'Davis', 'eve@company.com', 'HR', 68000, '2023-02-28'],
                    [6, 'Frank', 'Miller', 'frank@company.com', 'Marketing', 76000, '2021-09-12'],
                    [7, 'Grace', 'Wilson', 'grace@company.com', 'Engineering', 92000, '2020-04-18'],
                    [8, 'Hank', 'Moore', 'hank@company.com', 'Sales', 81000, '2022-06-01'],
                ],
            },
        ],
        pgSetupSQL: `
      DROP TABLE IF EXISTS employees CASCADE;
      CREATE TABLE employees (
        id SERIAL PRIMARY KEY,
        first_name VARCHAR(50) NOT NULL,
        last_name VARCHAR(50) NOT NULL,
        email VARCHAR(100) UNIQUE,
        department VARCHAR(50),
        salary DECIMAL(10,2),
        hire_date DATE
      );
      INSERT INTO employees (first_name, last_name, email, department, salary, hire_date) VALUES
        ('Alice', 'Johnson', 'alice@company.com', 'Engineering', 95000.00, '2021-03-15'),
        ('Bob', 'Smith', 'bob@company.com', 'Engineering', 88000.00, '2020-07-22'),
        ('Carol', 'Williams', 'carol@company.com', 'Marketing', 72000.00, '2022-01-10'),
        ('David', 'Brown', 'david@company.com', 'Engineering', 105000.00, '2019-11-05'),
        ('Eve', 'Davis', 'eve@company.com', 'HR', 68000.00, '2023-02-28'),
        ('Frank', 'Miller', 'frank@company.com', 'Marketing', 76000.00, '2021-09-12'),
        ('Grace', 'Wilson', 'grace@company.com', 'Engineering', 92000.00, '2020-04-18'),
        ('Hank', 'Moore', 'hank@company.com', 'Sales', 81000.00, '2022-06-01');
    `,
    },
    {
        title: 'Product Sales Analysis',
        description: 'Analyze product sales data using aggregate functions to generate business insights.',
        difficulty: 'Medium',
        category: 'Aggregation',
        question:
            'Write a SQL query to find the total revenue (quantity × price) for each product category, but only include categories where the total revenue exceeds $500. Sort the results by total revenue in descending order.',
        expectedOutput: 'A table with category and total_revenue columns.',
        hint: 'Consider using GROUP BY with HAVING for conditional aggregation.',
        tables: [
            {
                tableName: 'products',
                columns: [
                    { name: 'id', type: 'SERIAL', constraints: 'PRIMARY KEY' },
                    { name: 'name', type: 'VARCHAR(100)', constraints: 'NOT NULL' },
                    { name: 'category', type: 'VARCHAR(50)', constraints: '' },
                    { name: 'price', type: 'DECIMAL(10,2)', constraints: '' },
                ],
                sampleData: [
                    [1, 'Laptop Pro', 'Electronics', 1299.99],
                    [2, 'Wireless Mouse', 'Electronics', 29.99],
                    [3, 'Desk Chair', 'Furniture', 449.99],
                    [4, 'Standing Desk', 'Furniture', 699.99],
                    [5, 'Notebook Set', 'Stationery', 12.99],
                    [6, 'Pen Pack', 'Stationery', 8.99],
                ],
            },
            {
                tableName: 'orders',
                columns: [
                    { name: 'id', type: 'SERIAL', constraints: 'PRIMARY KEY' },
                    { name: 'product_id', type: 'INT', constraints: 'REFERENCES products(id)' },
                    { name: 'quantity', type: 'INT', constraints: '' },
                    { name: 'order_date', type: 'DATE', constraints: '' },
                ],
                sampleData: [
                    [1, 1, 3, '2024-01-15'],
                    [2, 2, 15, '2024-01-16'],
                    [3, 3, 5, '2024-01-17'],
                    [4, 4, 2, '2024-01-18'],
                    [5, 5, 50, '2024-01-19'],
                    [6, 6, 40, '2024-01-20'],
                    [7, 1, 1, '2024-02-01'],
                    [8, 3, 3, '2024-02-05'],
                ],
            },
        ],
        pgSetupSQL: `
      DROP TABLE IF EXISTS orders CASCADE;
      DROP TABLE IF EXISTS products CASCADE;
      
      CREATE TABLE products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        category VARCHAR(50),
        price DECIMAL(10,2)
      );
      
      CREATE TABLE orders (
        id SERIAL PRIMARY KEY,
        product_id INT REFERENCES products(id),
        quantity INT,
        order_date DATE
      );
      
      INSERT INTO products (name, category, price) VALUES
        ('Laptop Pro', 'Electronics', 1299.99),
        ('Wireless Mouse', 'Electronics', 29.99),
        ('Desk Chair', 'Furniture', 449.99),
        ('Standing Desk', 'Furniture', 699.99),
        ('Notebook Set', 'Stationery', 12.99),
        ('Pen Pack', 'Stationery', 8.99);
      
      INSERT INTO orders (product_id, quantity, order_date) VALUES
        (1, 3, '2024-01-15'),
        (2, 15, '2024-01-16'),
        (3, 5, '2024-01-17'),
        (4, 2, '2024-01-18'),
        (5, 50, '2024-01-19'),
        (6, 40, '2024-01-20'),
        (1, 1, '2024-02-01'),
        (3, 3, '2024-02-05');
    `,
    },
    {
        title: 'Student Grades Report',
        description: 'Use JOINs to combine student and enrollment data for academic reporting.',
        difficulty: 'Medium',
        category: 'JOINs',
        question:
            'Write a SQL query to display each student\'s name, the course they are enrolled in, and their grade. Include students who are not enrolled in any course (show NULL for course and grade). Order by student name.',
        expectedOutput: 'A table with student_name, course_name, and grade columns.',
        hint: 'Think about which type of JOIN would include all students even without enrollments.',
        tables: [
            {
                tableName: 'students',
                columns: [
                    { name: 'id', type: 'SERIAL', constraints: 'PRIMARY KEY' },
                    { name: 'name', type: 'VARCHAR(100)', constraints: 'NOT NULL' },
                    { name: 'email', type: 'VARCHAR(100)', constraints: 'UNIQUE' },
                    { name: 'enrollment_year', type: 'INT', constraints: '' },
                ],
                sampleData: [
                    [1, 'Aarav Patel', 'aarav@university.edu', 2023],
                    [2, 'Bella Chen', 'bella@university.edu', 2022],
                    [3, 'Carlos Rivera', 'carlos@university.edu', 2023],
                    [4, 'Diana Kim', 'diana@university.edu', 2024],
                    [5, 'Ethan Wright', 'ethan@university.edu', 2022],
                ],
            },
            {
                tableName: 'courses',
                columns: [
                    { name: 'id', type: 'SERIAL', constraints: 'PRIMARY KEY' },
                    { name: 'course_name', type: 'VARCHAR(100)', constraints: 'NOT NULL' },
                    { name: 'instructor', type: 'VARCHAR(100)', constraints: '' },
                    { name: 'credits', type: 'INT', constraints: '' },
                ],
                sampleData: [
                    [1, 'Database Systems', 'Dr. Smith', 4],
                    [2, 'Web Development', 'Prof. Jones', 3],
                    [3, 'Data Structures', 'Dr. Lee', 4],
                ],
            },
            {
                tableName: 'enrollments',
                columns: [
                    { name: 'id', type: 'SERIAL', constraints: 'PRIMARY KEY' },
                    { name: 'student_id', type: 'INT', constraints: 'REFERENCES students(id)' },
                    { name: 'course_id', type: 'INT', constraints: 'REFERENCES courses(id)' },
                    { name: 'grade', type: 'VARCHAR(2)', constraints: '' },
                ],
                sampleData: [
                    [1, 1, 1, 'A'],
                    [2, 1, 2, 'B+'],
                    [3, 2, 1, 'A-'],
                    [4, 2, 3, 'B'],
                    [5, 3, 2, 'A'],
                    [6, 5, 3, 'C+'],
                ],
            },
        ],
        pgSetupSQL: `
      DROP TABLE IF EXISTS enrollments CASCADE;
      DROP TABLE IF EXISTS courses CASCADE;
      DROP TABLE IF EXISTS students CASCADE;
      
      CREATE TABLE students (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE,
        enrollment_year INT
      );
      
      CREATE TABLE courses (
        id SERIAL PRIMARY KEY,
        course_name VARCHAR(100) NOT NULL,
        instructor VARCHAR(100),
        credits INT
      );
      
      CREATE TABLE enrollments (
        id SERIAL PRIMARY KEY,
        student_id INT REFERENCES students(id),
        course_id INT REFERENCES courses(id),
        grade VARCHAR(2)
      );
      
      INSERT INTO students (name, email, enrollment_year) VALUES
        ('Aarav Patel', 'aarav@university.edu', 2023),
        ('Bella Chen', 'bella@university.edu', 2022),
        ('Carlos Rivera', 'carlos@university.edu', 2023),
        ('Diana Kim', 'diana@university.edu', 2024),
        ('Ethan Wright', 'ethan@university.edu', 2022);
      
      INSERT INTO courses (course_name, instructor, credits) VALUES
        ('Database Systems', 'Dr. Smith', 4),
        ('Web Development', 'Prof. Jones', 3),
        ('Data Structures', 'Dr. Lee', 4);
      
      INSERT INTO enrollments (student_id, course_id, grade) VALUES
        (1, 1, 'A'),
        (1, 2, 'B+'),
        (2, 1, 'A-'),
        (2, 3, 'B'),
        (3, 2, 'A'),
        (5, 3, 'C+');
    `,
    },
    {
        title: 'Library Book Tracker',
        description: 'Use subqueries and date functions to track library book borrowing patterns.',
        difficulty: 'Hard',
        category: 'Subqueries',
        question:
            'Write a SQL query to find all books that have been borrowed more than once, showing the book title, author, total times borrowed, and the date it was last borrowed. Only include books from the "Fiction" or "Science" genres.',
        expectedOutput: 'A table with title, author, times_borrowed, and last_borrowed columns.',
        hint: 'You might need to combine GROUP BY with aggregate functions and use a subquery or HAVING clause.',
        tables: [
            {
                tableName: 'books',
                columns: [
                    { name: 'id', type: 'SERIAL', constraints: 'PRIMARY KEY' },
                    { name: 'title', type: 'VARCHAR(200)', constraints: 'NOT NULL' },
                    { name: 'author', type: 'VARCHAR(100)', constraints: '' },
                    { name: 'genre', type: 'VARCHAR(50)', constraints: '' },
                    { name: 'published_year', type: 'INT', constraints: '' },
                ],
                sampleData: [
                    [1, 'The Great Algorithm', 'Jane Coder', 'Science', 2020],
                    [2, 'Database Dreams', 'John Query', 'Fiction', 2019],
                    [3, 'SQL Mysteries', 'Alice Tables', 'Fiction', 2021],
                    [4, 'Binary Stars', 'Bob Logic', 'Science', 2022],
                    [5, 'The History of APIs', 'Carol Rest', 'History', 2018],
                ],
            },
            {
                tableName: 'borrows',
                columns: [
                    { name: 'id', type: 'SERIAL', constraints: 'PRIMARY KEY' },
                    { name: 'book_id', type: 'INT', constraints: 'REFERENCES books(id)' },
                    { name: 'borrower_name', type: 'VARCHAR(100)', constraints: '' },
                    { name: 'borrow_date', type: 'DATE', constraints: '' },
                    { name: 'return_date', type: 'DATE', constraints: '' },
                ],
                sampleData: [
                    [1, 1, 'Student A', '2024-01-10', '2024-01-24'],
                    [2, 1, 'Student B', '2024-02-01', '2024-02-15'],
                    [3, 2, 'Student C', '2024-01-05', '2024-01-20'],
                    [4, 2, 'Student A', '2024-02-10', '2024-02-25'],
                    [5, 2, 'Student D', '2024-03-01', '2024-03-15'],
                    [6, 3, 'Student B', '2024-01-15', null],
                    [7, 4, 'Student C', '2024-02-20', '2024-03-05'],
                    [8, 4, 'Student E', '2024-03-10', null],
                    [9, 5, 'Student A', '2024-01-20', '2024-02-03'],
                ],
            },
        ],
        pgSetupSQL: `
      DROP TABLE IF EXISTS borrows CASCADE;
      DROP TABLE IF EXISTS books CASCADE;
      
      CREATE TABLE books (
        id SERIAL PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        author VARCHAR(100),
        genre VARCHAR(50),
        published_year INT
      );
      
      CREATE TABLE borrows (
        id SERIAL PRIMARY KEY,
        book_id INT REFERENCES books(id),
        borrower_name VARCHAR(100),
        borrow_date DATE,
        return_date DATE
      );
      
      INSERT INTO books (title, author, genre, published_year) VALUES
        ('The Great Algorithm', 'Jane Coder', 'Science', 2020),
        ('Database Dreams', 'John Query', 'Fiction', 2019),
        ('SQL Mysteries', 'Alice Tables', 'Fiction', 2021),
        ('Binary Stars', 'Bob Logic', 'Science', 2022),
        ('The History of APIs', 'Carol Rest', 'History', 2018);
      
      INSERT INTO borrows (book_id, borrower_name, borrow_date, return_date) VALUES
        (1, 'Student A', '2024-01-10', '2024-01-24'),
        (1, 'Student B', '2024-02-01', '2024-02-15'),
        (2, 'Student C', '2024-01-05', '2024-01-20'),
        (2, 'Student A', '2024-02-10', '2024-02-25'),
        (2, 'Student D', '2024-03-01', '2024-03-15'),
        (3, 'Student B', '2024-01-15', NULL),
        (4, 'Student C', '2024-02-20', '2024-03-05'),
        (4, 'Student E', '2024-03-10', NULL),
        (5, 'Student A', '2024-01-20', '2024-02-03');
    `,
    },
    {
        title: 'E-Commerce Order Analytics',
        description: 'Advanced query combining multiple tables with window functions for business analytics.',
        difficulty: 'Hard',
        category: 'Window Functions',
        question:
            'Write a SQL query to find each customer\'s name, their total number of orders, total amount spent, and their rank among all customers based on total spending (highest spender = rank 1). Use window functions for ranking.',
        expectedOutput: 'A table with customer_name, total_orders, total_spent, and spending_rank columns.',
        hint: 'Look into RANK() or DENSE_RANK() window functions combined with aggregate functions.',
        tables: [
            {
                tableName: 'customers',
                columns: [
                    { name: 'id', type: 'SERIAL', constraints: 'PRIMARY KEY' },
                    { name: 'name', type: 'VARCHAR(100)', constraints: 'NOT NULL' },
                    { name: 'email', type: 'VARCHAR(100)', constraints: 'UNIQUE' },
                    { name: 'city', type: 'VARCHAR(50)', constraints: '' },
                ],
                sampleData: [
                    [1, 'Priya Sharma', 'priya@email.com', 'Mumbai'],
                    [2, 'James Wilson', 'james@email.com', 'New York'],
                    [3, 'Yuki Tanaka', 'yuki@email.com', 'Tokyo'],
                    [4, 'Maria Garcia', 'maria@email.com', 'Madrid'],
                    [5, 'Ahmed Hassan', 'ahmed@email.com', 'Cairo'],
                ],
            },
            {
                tableName: 'customer_orders',
                columns: [
                    { name: 'id', type: 'SERIAL', constraints: 'PRIMARY KEY' },
                    { name: 'customer_id', type: 'INT', constraints: 'REFERENCES customers(id)' },
                    { name: 'order_total', type: 'DECIMAL(10,2)', constraints: '' },
                    { name: 'order_date', type: 'DATE', constraints: '' },
                    { name: 'status', type: 'VARCHAR(20)', constraints: '' },
                ],
                sampleData: [
                    [1, 1, 150.00, '2024-01-15', 'completed'],
                    [2, 1, 320.50, '2024-02-20', 'completed'],
                    [3, 2, 89.99, '2024-01-22', 'completed'],
                    [4, 2, 445.00, '2024-03-01', 'completed'],
                    [5, 2, 67.50, '2024-03-15', 'completed'],
                    [6, 3, 1200.00, '2024-02-10', 'completed'],
                    [7, 4, 234.99, '2024-01-30', 'completed'],
                    [8, 4, 178.50, '2024-02-28', 'completed'],
                    [9, 5, 560.00, '2024-03-05', 'completed'],
                    [10, 5, 89.99, '2024-03-20', 'completed'],
                ],
            },
        ],
        pgSetupSQL: `
      DROP TABLE IF EXISTS customer_orders CASCADE;
      DROP TABLE IF EXISTS customers CASCADE;
      
      CREATE TABLE customers (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE,
        city VARCHAR(50)
      );
      
      CREATE TABLE customer_orders (
        id SERIAL PRIMARY KEY,
        customer_id INT REFERENCES customers(id),
        order_total DECIMAL(10,2),
        order_date DATE,
        status VARCHAR(20)
      );
      
      INSERT INTO customers (name, email, city) VALUES
        ('Priya Sharma', 'priya@email.com', 'Mumbai'),
        ('James Wilson', 'james@email.com', 'New York'),
        ('Yuki Tanaka', 'yuki@email.com', 'Tokyo'),
        ('Maria Garcia', 'maria@email.com', 'Madrid'),
        ('Ahmed Hassan', 'ahmed@email.com', 'Cairo');
      
      INSERT INTO customer_orders (customer_id, order_total, order_date, status) VALUES
        (1, 150.00, '2024-01-15', 'completed'),
        (1, 320.50, '2024-02-20', 'completed'),
        (2, 89.99, '2024-01-22', 'completed'),
        (2, 445.00, '2024-03-01', 'completed'),
        (2, 67.50, '2024-03-15', 'completed'),
        (3, 1200.00, '2024-02-10', 'completed'),
        (4, 234.99, '2024-01-30', 'completed'),
        (4, 178.50, '2024-02-28', 'completed'),
        (5, 560.00, '2024-03-05', 'completed'),
        (5, 89.99, '2024-03-20', 'completed');
    `,
    },
];

async function seedDatabase() {
    try {
        console.log('Starting database seed...\n');

        // Connect to MongoDB
        await connectMongoDB();

        // Clear existing assignments
        await Assignment.deleteMany({});
        console.log('🗑️  Cleared existing assignments from MongoDB');

        // Insert assignments into MongoDB
        const insertedAssignments = await Assignment.insertMany(assignments);
        console.log(`📝 Inserted ${insertedAssignments.length} assignments into MongoDB`);

        // Setup tables in PostgreSQL
        const client = await pgPool.connect();
        try {
            for (const assignment of assignments) {
                console.log(`Setting up PostgreSQL tables for: "${assignment.title}"`);
                await client.query(assignment.pgSetupSQL);
                console.log(` Tables created and data inserted for assignment: "${assignment.title}"`);
            }
        } finally {
            client.release();
        }

        console.log('Database seeding complete!');
        console.log(`   MongoDB: ${insertedAssignments.length} assignments`);
        console.log('   PostgreSQL: All tables and sample data ready');
    } catch (error) {
        console.error('Seed Error:', error.message);
    } finally {
        await mongoose.disconnect();
        await pgPool.end();
        process.exit(0);
    }
}

seedDatabase();
