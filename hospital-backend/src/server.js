require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const path = require('path');
const appointmentRoutes = require('./routes/appointmentRoutes');
const authRoutes = require('./routes/authRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');
const blogRoutes = require('./routes/blogRoutes');
const contactRoutes = require('./routes/contactRoutes'); // ✅ Import contact routes

// Initialize express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
    credentials: true
}));

// Parse JSON bodies
app.use(express.json());

// Serve static files from the root directory
app.use(express.static(path.join(__dirname, '../..')));

// Add detailed request logging middleware
app.use((req, res, next) => {
    console.log('\n=== New Request ===');
    console.log(`${req.method} ${req.url}`);
    console.log('Headers:', req.headers);
    if (req.method === 'POST') {
        console.log('Request body:', JSON.stringify(req.body, null, 2));
    }
    next();
});

// Mount API routes
app.use('/api/v1/appointments', appointmentRoutes);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/blogs', blogRoutes);
app.use('/api/v1/feedback', feedbackRoutes);
app.use('/api/v1/contact', contactRoutes); // ✅ Add this line here

// Serve frontend pages
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../../index.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, '../../about.html'));
});

app.get('/services', (req, res) => {
    res.sendFile(path.join(__dirname, '../../services.html'));
});

app.get('/doctors', (req, res) => {
    res.sendFile(path.join(__dirname, '../../doctors.html'));
});

app.get('/blog', (req, res) => {
    res.sendFile(path.join(__dirname, '../../blog.html'));
});

app.get('/appointment', (req, res) => {
    res.sendFile(path.join(__dirname, '../../appointment.html'));
});

app.get('/social', (req, res) => {
    res.sendFile(path.join(__dirname, '../../social.html'));
});

app.get('/emergency', (req, res) => {
    res.sendFile(path.join(__dirname, '../../emergency.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, '../../contact.html'));
});

app.get('/feedback', (req, res) => {
    res.sendFile(path.join(__dirname, '../../feedback.html'));
});

// Error handling middleware with more details
app.use((err, req, res, next) => {
    console.error('Error details:', {
        message: err.message,
        stack: err.stack,
        url: req.url,
        method: req.method,
        body: req.body
    });
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: err.message
    });
});

// Handle 404 errors with more information
app.use((req, res) => {
    console.log('404 Not Found:', {
        method: req.method,
        url: req.url,
        headers: req.headers,
        body: req.body
    });
    
    if (req.url.startsWith('/images/')) {
        res.status(404).send('Image not found');
    } else {
        res.status(404).json({
            success: false,
            message: 'Route not found',
            path: req.url
        });
    }
});

// Start server with basic port conflict handling
const DEFAULT_PORT = process.env.PORT ? Number(process.env.PORT) : 8080;
const MAX_PORT_ATTEMPTS = 3;

const startServer = (port, attempt = 1) => {
    const server = app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
        console.log(`Blog API available at http://localhost:${port}/api/v1/blogs`);
    });

    server.on('error', (err) => {
        if (err.code === 'EADDRINUSE' && attempt < MAX_PORT_ATTEMPTS) {
            const nextPort = port + 1;
            console.warn(`Port ${port} in use. Retrying on port ${nextPort} (attempt ${attempt + 1}/${MAX_PORT_ATTEMPTS})`);
            startServer(nextPort, attempt + 1);
        } else if (err.code === 'EADDRINUSE') {
            console.error(`Port ${port} is in use. Please free the port or set a different PORT environment variable.`);
            process.exit(1);
        } else {
            throw err;
        }
    });
};

startServer(DEFAULT_PORT);