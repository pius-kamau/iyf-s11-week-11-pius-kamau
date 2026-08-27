const Comment = require('../models/Comment');
const Post = require('../models/Post');

// Get comments for a post
const getComments = async (req, res, next) => {
    try {
        const { postId } = req.params;
        const { page = 1, limit = 10 } = req.query;
        
        const skip = (parseInt(page) - 1) * parseInt(limit);
        
        const comments = await Comment.find({ post: postId })
            .populate('author', 'username profile.firstName profile.lastName')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));
        
        const total = await Comment.countDocuments({ post: postId });
        
        res.json({
            success: true,
            count: comments.length,
            total,
            page: parseInt(page),
            totalPages: Math.ceil(total / parseInt(limit)),
            comments
        });
        
    } catch (error) {
        next(error);
    }
};

// Add comment to post
const createComment = async (req, res, next) => {
    try {
        const { content } = req.body;
        const { postId } = req.params;
        
        // Check if post exists
        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ 
                success: false,
                error: 'Post not found' 
            });
        }
        
        // Validate content
        if (!content || content.trim().length === 0) {
            return res.status(400).json({
                success: false,
                error: 'Comment content is required'
            });
        }
        
        const comment = new Comment({
            content: content.trim(),
            author: req.user._id,
            post: postId
        });
        
        await comment.save();
        
        // Populate author info
        await comment.populate('author', 'username email profile.firstName profile.lastName');
        
        res.status(201).json({
            success: true,
            message: 'Comment added successfully',
            comment
        });
        
    } catch (error) {
        next(error);
    }
};

// Update comment
const updateComment = async (req, res, next) => {
    try {
        const { content } = req.body;
        const { commentId } = req.params;
        
        const comment = await Comment.findById(commentId);
        
        if (!comment) {
            return res.status(404).json({
                success: false,
                error: 'Comment not found'
            });
        }
        
        // Check ownership
        if (comment.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                error: 'You can only edit your own comments'
            });
        }
        
        comment.content = content.trim();
        await comment.save();
        
        await comment.populate('author', 'username profile.firstName profile.lastName');
        
        res.json({
            success: true,
            message: 'Comment updated successfully',
            comment
        });
        
    } catch (error) {
        next(error);
    }
};

// Delete comment
const deleteComment = async (req, res, next) => {
    try {
        const { commentId } = req.params;
        
        const comment = await Comment.findById(commentId);
        
        if (!comment) {
            return res.status(404).json({
                success: false,
                error: 'Comment not found'
            });
        }
        
        // Check ownership (allow admin to delete any comment)
        if (comment.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                error: 'You can only delete your own comments'
            });
        }
        
        await comment.deleteOne();
        
        res.status(204).send();
        
    } catch (error) {
        next(error);
    }
};

// Like a comment
const likeComment = async (req, res, next) => {
    try {
        const { commentId } = req.params;
        
        const comment = await Comment.findById(commentId);
        
        if (!comment) {
            return res.status(404).json({
                success: false,
                error: 'Comment not found'
            });
        }
        
        comment.likes += 1;
        await comment.save();
        
        res.json({
            success: true,
            message: 'Comment liked successfully',
            comment
        });
        
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getComments,
    createComment,
    updateComment,
    deleteComment,
    likeComment
};
