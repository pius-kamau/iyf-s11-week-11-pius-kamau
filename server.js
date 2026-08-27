const dotenv = require('dotenv');
const connectDB = require('./src/config/database');

// Load environment variables
dotenv.config();

const app = require('./src/app');
const PORT = process.env.PORT || 3000;

// Connect to database and start server
const startServer = async () => {
    try {
        await connectDB();
        
        app.listen(PORT, () => {
            console.log(`\n🚀 Server running on port ${PORT}`);
            console.log(`📡 Environment: ${process.env.NODE_ENV}`);
            console.log(`🔗 API URL: http://localhost:${PORT}/api`);
            console.log(`💚 Health check: http://localhost:${PORT}/api/health`);
            console.log(`\n📝 Available endpoints:`);
            console.log(`   POST /api/auth/register  - Register new user`);
            console.log(`   POST /api/auth/login     - Login user`);
            console.log(`   GET  /api/posts          - Get all posts`);
            console.log(`   POST /api/posts          - Create post (auth required)`);
            console.log(`   GET  /api/posts/:id      - Get single post`);
            console.log(`   PUT  /api/posts/:id      - Update post (auth required)`);
            console.log(`   DEL  /api/posts/:id      - Delete post (auth required)`);
            console.log(`\n🔐 Test with Postman or curl`);
        });
        
    } catch (error) {
        console.error('❌ Failed to start server:', error.message);
        process.exit(1);
    }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err);
    process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
    process.exit(1);
});

startServer();
