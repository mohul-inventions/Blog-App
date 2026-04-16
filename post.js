const express = require("express");
const Post = require("../models/Post");
const auth = require("../middleware/auth"); // Our bouncer!

const router = express.Router();

// @route   POST /api/posts
// @desc    Create a new blog post (Protected: Must be logged in)
router.post("/", auth, async (req, res) => {
    try {
        const { title, content } = req.body;

        // Create the post and attach the logged-in user's ID as the author
        const newPost = new Post({
            title: title,
            content: content,
            author: req.user.id 
        });

        const post = await newPost.save();
        res.status(201).json(post);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// @route   GET /api/posts
// @desc    Get all blog posts (Public: Anyone can read)
router.get("/", async (req, res) => {
    try {
        // .populate() replaces the author ID with the author's actual name!
        const posts = await Post.find().populate("author", "name").sort({ createdAt: -1 });
        res.json(posts);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

module.exports = router;