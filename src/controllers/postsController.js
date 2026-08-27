const Post = require('../models/Post');
const Comment = require('../models/Comment');

// Get all posts with filtering, sorting, and pagination
const getAllPosts = async (req, res, next) => {
    try {
        const { 
            author, 
            search, 
            sort, 
            page = 1, 
            limit = 10,
            tag 
        } = req.query;
        
        // Build query
        let query = {};
        
        if (author) {
            query.author = author;
        }
        
        if (search) {
            query.$text = { $search: search };
        }
        
        if (tag) {
            query.tags = tag;
        }
        
        // Build sort
        let sortOption = { createdAt: -1 };  // Default: newest first
        
        if (sort === 'oldest') {
            sortOption = { createdAt: 1 };
        } else if (sort === 'popular') {
            sortOption = { likes: -1 };
        } else if (sort === 'title') {
            sortOption = { title: 1 };
        }
        
        // Pagination
        const skip = (parseInt(page) - 1) * parseInt(limit);
        const limitNum = parseInt(limit);
        
        // Execute query with population
        const posts = await Post.find(query)
            .populate('author', 'username email profile.firstName profile.lastName')
            .sort(sortOption)
            .skip(skip)
            .limit(limitNum);
        
        // Get total count for pagination
        const total = await Post.countDocuments(query);
        
        // Get comment counts for each post
        const postsWithComments = await Promise.all(posts.map(async (post) => {
            const commentCount = await Comment.countDocuments({ post: post._id });
            return {
                ...post.toJSON(),
                commentCount
            };
        }));
        
        res.json({
            success: true,
            count: postsWithComments.length,
            total,
            page: parseInt(page),
            totalPages: Math.ceil(total / limitNum),
            posts: postsWithComments
        });
        
    } catch (error) {
        next(error);
    }
};

// Get single post by ID
const getPostById = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id)
            .populate('author', 'username email profile.firstName profile.lastName');
        
        if (!post) {
            return res.status(404).json({ 
                success: false,
                error: 'Post not found' 
            });
        }
        
        // Get comments for this post
        const comments = await Comment.find({ post: post._id })
            .populate('author', 'username profile.firstName profile.lastName')
            .sort({ createdAt: -1 });
        
        res.json({
            success: true,
            post,
            comments
        });
        
    } catch (error) {
        // Handle invalid ObjectId
        if (error.name === 'CastError') {
            return res.status(400).json({ 
                success: false,
                error: 'Invalid post ID' 
            });
        }
        next(error);
    }
};

// Create new post
const createPost = async (req, res, next) => {
    try {
        const { title, content, tags } = req.body;
        
        // Validate input
        if (!title || !content) {
            return res.status(400).json({
                success: false,
                error: 'Title and content are required'
            });
        }
        
        const post = new Post({
            title,
            content,
            author: req.user._id,  // From auth middleware
            tags: tags || []
        });
        
        await post.save();
        
        // Populate author info
        await post.populate('author', 'username email');
        
        res.status(201).json({
            success: true,
            message: 'Post created successfully',
            post
        });
        
    } catch (error) {
        // Handle validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(e => e.message);
            return res.status(400).json({ 
                success: false,
                errors: messages 
            });
        }
        next(error);
    }
};

// Update post
const updatePost = async (req, res, next) => {
    try {
        const { title, content, tags, published } = req.body;
        
        // Find post
        const post = await Post.findById(req.params.id);
        
        if (!post) {
            return res.status(404).json({ 
                success: false,
                error: 'Post not found' 
            });
        }
        
        // Check ownership
        if (post.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({ 
                success: false,
                error: 'You can only edit your own posts' 
            });
        }
        
        // Update fields
        if (title) post.title = title;
        if (content) post.content = content;
        if (tags) post.tags = tags;
        if (published !== undefined) post.published = published;
        
        await post.save();
        
        res.json({
            success: true,
            message: 'Post updated successfully',
            post
        });
        
    } catch (error) {
        next(error);
    }
};

// Delete post
const deletePost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        
        if (!post) {
            return res.status(404).json({ 
                success: false,
                error: 'Post not found' 
            });
        }
        
        // Check ownership (allow admin to delete any post)
        if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ 
                success: false,
                error: 'You can only delete your own posts' 
            });
        }
        
        // Delete associated comments
        await Comment.deleteMany({ post: post._id });
        
        // Delete the post
        await post.deleteOne();
        
        res.status(204).send();
        
    } catch (error) {
        next(error);
    }
};

// Like a post
const likePost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        
        if (!post) {
            return res.status(404).json({ 
                success: false,
                error: 'Post not found' 
            });
        }
        
        await post.like();  // Using instance method
        
        res.json({
            success: true,
            message: 'Post liked successfully',
            post
        });
        
    } catch (error) {
        next(error);
    }
};

// Unlike a post
const unlikePost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        
        if (!post) {
            return res.status(404).json({ 
                success: false,
                error: 'Post not found' 
            });
        }
        
        await post.unlike();  // Using instance method
        
        res.json({
            success: true,
            message: 'Post unliked successfully',
            post
        });
        
    } catch (error) {
        next(error);
    }
};

// Force delete post (admin only)
const forceDelete = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        
        if (!post) {
            return res.status(404).json({ 
                success: false,
                error: 'Post not found' 
            });
        }
        
        // Delete associated comments
        await Comment.deleteMany({ post: post._id });
        
        // Delete the post
        await post.deleteOne();
        
        res.status(204).send();
        
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost,
    likePost,
    unlikePost,
    forceDelete
};
