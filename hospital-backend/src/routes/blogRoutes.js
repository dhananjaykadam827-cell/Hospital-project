const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');
const Image = require('../models/Image');
const jwt = require('jsonwebtoken');
const multer = require('multer');

// Configure multer for memory storage
const upload = multer({
    storage: multer.memoryStorage(),
    fileFilter: (req, file, cb) => {
        if (!file.mimetype.startsWith('image/')) {
            return cb(new Error('Only image files are allowed!'), false);
        }
        cb(null, true);
    },
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    }
});

// Authentication middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required'
        });
    }

    jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
        if (err) {
            return res.status(403).json({
                success: false,
                message: 'Invalid token'
            });
        }
        req.user = user;
        next();
    });
};

// Get all blog posts (public)
router.get('/', async (req, res) => {
    try {
        const blogs = await Blog.find({ status: 'published' })
            .populate('image')
            .sort({ createdAt: -1 });

        // Transform the response to include image URLs
        const transformedBlogs = blogs.map(blog => {
            const blogObj = blog.toObject();
            if (blogObj.image) {
                blogObj.imageUrl = `/api/v1/blogs/image/${blogObj.image._id}`;
            }
            return blogObj;
        });

        res.json({
            success: true,
            data: transformedBlogs
        });
    } catch (error) {
        console.error('Error fetching blogs:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching blog posts'
        });
    }
});

// Get single blog post (public)
router.get('/:id', async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id).populate('image');
        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Blog post not found'
            });
        }

        // Transform the response to include image URL
        const blogObj = blog.toObject();
        if (blogObj.image) {
            blogObj.imageUrl = `/api/v1/blogs/image/${blogObj.image._id}`;
        }

        res.json({
            success: true,
            data: blogObj
        });
    } catch (error) {
        console.error('Error fetching blog:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching blog post'
        });
    }
});

// Create blog post (protected)
router.post('/', authenticateToken, upload.single('image'), async (req, res) => {
    try {
        let imageId = null;

        // If an image was uploaded, save it to MongoDB
        if (req.file) {
            const image = new Image({
                name: req.file.originalname,
                contentType: req.file.mimetype,
                data: req.file.buffer
            });
            const savedImage = await image.save();
            imageId = savedImage._id;
        }

        // Create the blog post with image reference if exists
        const blogData = {
            title: req.body.title,
            content: req.body.content,
            author: req.body.author,
            tags: req.body.tags.split(',').map(tag => tag.trim()),
            status: req.body.status
        };

        if (imageId) {
            blogData.image = imageId;
        }

        const blog = await Blog.create(blogData);
        
        // Populate the image data for response
        const populatedBlog = await Blog.findById(blog._id).populate('image');

        res.status(201).json({
            success: true,
            data: populatedBlog
        });
    } catch (error) {
        console.error('Error creating blog:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Error creating blog post'
        });
    }
});

// Update blog post (protected)
router.put('/:id', authenticateToken, async (req, res) => {
    try {
        const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Blog post not found'
            });
        }
        res.json({
            success: true,
            data: blog
        });
    } catch (error) {
        console.error('Error updating blog:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating blog post'
        });
    }
});

// Delete blog post (protected)
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const blog = await Blog.findByIdAndDelete(req.params.id);
        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Blog post not found'
            });
        }
        res.json({
            success: true,
            message: 'Blog post deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting blog:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting blog post'
        });
    }
});

// Get image
router.get('/image/:id', async (req, res) => {
    try {
        const image = await Image.findById(req.params.id);
        if (!image) {
            return res.status(404).json({
                success: false,
                message: 'Image not found'
            });
        }

        res.set('Content-Type', image.contentType);
        res.send(image.data);
    } catch (error) {
        console.error('Error fetching image:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching image'
        });
    }
});

module.exports = router; 