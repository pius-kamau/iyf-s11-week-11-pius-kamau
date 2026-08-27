const express = require('express');
const router = express.Router();
const postsRoutes = require('./posts');
const commentsRoutes = require('./comments');
const authRoutes = require('./auth');

// API Routes
router.use('/auth', authRoutes);
router.use('/posts', postsRoutes);
router.use('/posts/:postId/comments', commentsRoutes);

// Health check
router.get('/health', (req, res) => {
    res.json({
        success: true,
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// API info
router.get('/', (req, res) => {
    res.json({
        success: true,
        name: 'CommunityHub API',
        version: '2.0.0',
        description: 'Community platform with authentication and database',
        endpoints: {
            auth: '/api/auth',
            posts: '/api/posts',
            comments: '/api/posts/:postId/comments',
            health: '/api/health'
        }
    });
});

module.exports = router;
