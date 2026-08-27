const express = require('express');
const router = express.Router({ mergeParams: true });
const commentsController = require('../controllers/commentsController');
const { protect } = require('../middleware/auth');

// Public routes
router.get('/', commentsController.getComments);

// Protected routes
router.post('/', protect, commentsController.createComment);
router.put('/:commentId', protect, commentsController.updateComment);
router.delete('/:commentId', protect, commentsController.deleteComment);
router.patch('/:commentId/like', protect, commentsController.likeComment);

module.exports = router;
