const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// Create admin user if it doesn't exist
const createAdminUser = async () => {
    try {
        const adminEmail = 'admin@haripur.com';
        const adminPassword = 'admin123';
        console.log('Checking for existing admin user...');

        // Remove any prior admin user by email or username to avoid duplicate key errors
        await User.deleteMany({ $or: [{ email: adminEmail }, { username: 'Admin' }] });
        console.log('Deleted existing admin user records (if any)');

        // Create new admin user with plain text password
        console.log('Creating new admin user...');
        const adminUser = await User.create({
            username: 'Admin',
            email: adminEmail,
            password: adminPassword, // Store plain text password
            role: 'admin'
        });

        // Verify the password is stored as plain text
        const verifyUser = await User.findOne({ email: adminEmail });
        console.log('Verifying stored password:', {
            expected: adminPassword,
            stored: verifyUser.password
        });

        console.log('Admin user created successfully:', {
            id: adminUser._id,
            email: adminUser.email,
            role: adminUser.role
        });
    } catch (error) {
        console.error('Error in createAdminUser:', error);
    }
};

// Create admin user on startup
createAdminUser();

// Reset admin password route
router.post('/reset-admin-password', async (req, res) => {
    try {
        const adminEmail = 'admin@haripur.com';
        const newPassword = 'admin123';
        
        // Find admin user
        const adminUser = await User.findOne({ email: adminEmail });
        if (!adminUser) {
            return res.status(404).json({ message: "Admin user not found" });
        }

        // Update password
        adminUser.password = newPassword;
        await adminUser.save();

        console.log('Admin password reset successfully');
        res.json({ message: "Admin password reset successfully" });
    } catch (error) {
        console.error('Error resetting admin password:', error);
        res.status(500).json({ message: error.message });
    }
});

// Signup route
router.post('/signup', async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already registered. Please use a different email." });
        }

        // Create new user with plain text password
        const user = await User.create({
            username,
            email,
            password, // Store plain text password
            role
        });

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Signin route
router.post('/signin', async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log('Signin attempt received:', { email, password: '***' });

        if (!email || !password) {
            console.log('Missing email or password');
            return res.status(400).json({ 
                success: false,
                message: "Email and password are required" 
            });
        }

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            console.log('User not found for email:', email);
            return res.status(400).json({ 
                success: false,
                message: "User not found. Please register first." 
            });
        }

        console.log('User found:', {
            id: user._id,
            email: user.email,
            role: user.role,
            storedPassword: user.password // Log the stored password
        });

        // Simple password comparison
        console.log('Comparing passwords:', {
            provided: password,
            stored: user.password
        });

        if (password !== user.password) {
            console.log('Password mismatch for user:', email);
            return res.status(400).json({ 
                success: false,
                message: "Incorrect password. Please try again." 
            });
        }

        console.log('Password verified for user:', email);

        // Generate token
        const token = jwt.sign(
            { 
                id: user._id,
                role: user.role 
            },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '24h' }
        );

        console.log('Login successful for user:', email);
        res.json({
            success: true,
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Signin error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get current user
router.get('/me', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: "No token provided" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({
            success: true,
            user
        });
    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Invalid token"
        });
    }
});

module.exports = router; 