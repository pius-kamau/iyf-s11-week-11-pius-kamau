-- ============================================
-- SQL Fundamentals - CommunityHub SQL Exercise
-- ============================================

-- 1. Create posts table
CREATE TABLE posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    author TEXT NOT NULL,
    title TEXT NOT NULL,
    content TEXT,
    likes INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. Insert sample posts
INSERT INTO posts (author, title, content, likes) VALUES
    ('Pius Kamau', 'Hello SQL', 'This is my first SQL post', 3),
    ('Amina Hassan', 'Joins are fun', 'SQL joins make relational data powerful', 7),
    ('Pius Kamau', 'Second Post', 'Another post from me', 1),
    ('John Doe', 'SQL vs NoSQL', 'When to use each database type', 5),
    ('Jane Smith', 'Database Design', 'Best practices for schema design', 2);

-- 3. SELECT all posts ordered by likes (descending)
SELECT * FROM posts ORDER BY likes DESC;

-- 4. SELECT only posts by a specific author (WHERE)
SELECT * FROM posts WHERE author = 'Pius Kamau';

-- 5. SELECT posts with more than 2 likes
SELECT * FROM posts WHERE likes > 2;

-- 6. Create users table
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 7. Insert users
INSERT INTO users (username, email, full_name) VALUES
    ('pius', 'pius@example.com', 'Pius Kamau'),
    ('amina', 'amina@example.com', 'Amina Hassan'),
    ('johndoe', 'john@example.com', 'John Doe'),
    ('janesmith', 'jane@example.com', 'Jane Smith');

-- 8. JOIN - Link posts to users
SELECT 
    posts.title,
    posts.content,
    posts.likes,
    users.username,
    users.full_name,
    users.email
FROM posts
JOIN users ON posts.author = users.username
ORDER BY posts.likes DESC;

-- 9. SELECT with GROUP BY - Count posts per author
SELECT 
    users.username,
    users.full_name,
    COUNT(posts.id) as post_count,
    SUM(posts.likes) as total_likes
FROM users
LEFT JOIN posts ON posts.author = users.username
GROUP BY users.id
ORDER BY post_count DESC;

-- 10. SELECT with aggregate functions
SELECT 
    COUNT(*) as total_posts,
    AVG(likes) as avg_likes,
    MAX(likes) as max_likes,
    MIN(likes) as min_likes
FROM posts;

-- ============================================
-- 11. When to choose SQL vs NoSQL
-- ============================================
/*
SQL (Relational) Databases:
- Choose SQL when you need ACID transactions, complex queries, and relationships
- Best for financial systems, inventory management, and applications requiring data integrity
- Excellent for reporting and analytics with complex JOIN operations

NoSQL Databases:
- Choose NoSQL for high scalability, flexible schema, and large data volumes
- Best for real-time applications, content management, and rapid prototyping
- Excellent for document storage, key-value lookups, and horizontal scaling
*/
