const express = require('express');
const router = express.Router();
const postsController = require('../controllers/postsController');
const { protect, restrictTo } = require('../middleware/auth');

// Public routes
router.get('/', postsController.getAllPosts);
router.get('/:id', postsController.getPostById);

// Protected routes
router.post('/', protect, postsController.createPost);
router.put('/:id', protect, postsController.updatePost);
router.delete('/:id', protect, postsController.deletePost);
router.patch('/:id/like', protect, postsController.likePost);
router.patch('/:id/unlike', protect, postsController.unlikePost);

// Admin only
router.delete('/:id/force', protect, restrictTo('admin'), postsController.forceDelete);

module.exports = router;
