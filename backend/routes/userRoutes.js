
const express = require("express");
const router = express.Router();

const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { OAuth2Client } = require("google-auth-library");

// Google OAuth client
const googleClient = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID
);

// Test user route
router.get("/", (req, res) => {
    res.send("MUSEON User API is working!");
});


// ===============================
// USER REGISTRATION API
// ===============================
router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            authProvider: "local"
        });

        await newUser.save();

        res.status(201).json({
            message: "Registration successful!",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        console.error("REGISTER ERROR:", error);

        res.status(500).json({
            message: "Registration failed"
        });
    }
});


// ===============================
// USER LOGIN API
// ===============================
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            email: normalizedEmail
        });

        if (!user || !user.password) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            message: "Login successful!",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("LOGIN ERROR:", error);

        res.status(500).json({
            message: "Login failed"
        });
    }
});


// ===============================
// GOOGLE LOGIN API
// ===============================
router.post("/google", async (req, res) => {
    try {
        const { credential } = req.body;

        if (!credential) {
            return res.status(400).json({
                message: "Google credential is required"
            });
        }

        if (!process.env.GOOGLE_CLIENT_ID) {
            console.error("GOOGLE_CLIENT_ID is missing");

            return res.status(500).json({
                message: "Google authentication is not configured"
            });
        }

        // Verify Google ID token
        const ticket = await googleClient.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID
        });

        const payload = ticket.getPayload();

        if (!payload || !payload.email_verified || !payload.sub) {
            return res.status(401).json({
                message: "Google account verification failed"
            });
        }

        const googleId = payload.sub;
        const name = payload.name;
        const email = payload.email.toLowerCase();

        // Check whether Google account already exists
        let user = await User.findOne({
            googleId: googleId
        });

        // If this is a new Google account
        if (!user) {

            // Check whether email is already registered locally
            const existingEmailUser = await User.findOne({
                email: email
            });

            if (existingEmailUser) {
                return res.status(409).json({
                    message: "This email is already registered using email and password. Please sign in using your existing method."
                });
            }

            // Create new Google user
            user = new User({
                name: name || email.split("@")[0],
                email: email,
                googleId: googleId,
                authProvider: "google"
            });

            await user.save();
        }

        // Generate MUSEON JWT
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            message: "Google login successful!",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("GOOGLE LOGIN ERROR:", error);

        res.status(401).json({
            message: "Google authentication failed"
        });
    }
});


// Export router
module.exports = router;
