const mysql = require('mysql2/promise');
require('dotenv').config();

let pool = null;

const Connection = async () => {
    try {
        if (!pool) {
            pool = mysql.createPool({
                host: process.env.DB_HOST,
                port: process.env.DB_PORT,
                user: process.env.DB_USER,
                password: process.env.DB_PASS,
                database: process.env.DB_NAME,
                waitForConnections: true,
                connectionLimit: 10,
                queueLimit: 0
            });

            // Test the connection
            const connection = await pool.getConnection();
            await connection.ping();
            
            // Initialize tables
            await connection.query(`
                CREATE TABLE IF NOT EXISTS users (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    firstName VARCHAR(255),
                    lastName VARCHAR(255),
                    userName VARCHAR(255) UNIQUE NOT NULL,
                    email VARCHAR(255) UNIQUE NOT NULL,
                    password VARCHAR(255) NOT NULL,
                    phone VARCHAR(255) UNIQUE,
                    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    INDEX idx_email (email),
                    INDEX idx_username (userName),
                    INDEX idx_phone (phone)
                )
            `);
            
            await connection.query(`
                CREATE TABLE IF NOT EXISTS products (
                    id VARCHAR(255) PRIMARY KEY,
                    url TEXT,
                    detailUrl TEXT,
                    title_shortTitle VARCHAR(255),
                    title_longTitle TEXT,
                    price_mrp DECIMAL(10, 2),
                    price_cost DECIMAL(10, 2),
                    price_discount VARCHAR(50),
                    quantity INT DEFAULT 1,
                    description TEXT,
                    discount VARCHAR(255),
                    tagline VARCHAR(255),
                    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                )
            `);
            
            await connection.query(`
                CREATE TABLE IF NOT EXISTS orders (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    username VARCHAR(255) NOT NULL,
                    orders JSON,
                    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    INDEX idx_username (username)
                )
            `);
            
            await connection.query(`
                CREATE TABLE IF NOT EXISTS tokens (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    token TEXT NOT NULL,
                    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    INDEX idx_token (token(255))
                )
            `);
            
            connection.release();
            
            console.log("Aiven MySQL Connected");
        }
        return pool;
    } catch (e) {
        console.log(`Database Connection Error: ${e.message}`);
        throw e;
    }
};

// Helper function to get the pool
const getPool = () => {
    if (!pool) {
        throw new Error('Database connection not initialized. Call Connection() first.');
    }
    return pool;
};

module.exports = { Connection, getPool };
