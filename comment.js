const express = require("express");
const Comment = require("../models/Comment");
const auth = require("../middleware/auth"); // Our bouncer!

const router = express.Router();

// @route   POST /api/comments/:postId
// @desc    Add a comment to a specific post (Protected)
router.post("/:postId", auth, async (req, res) => {
    try {
        const { text } = req.body;
        const postId = req.params.postId; // Grabs the ID from the URL

        // Create the new comment linking both the User and the Post
        const newComment = new Comment({
            text: text,
            author: req.user.id, // Grabbed securely from the JWT Token
            post: postId         // Grabbed from the URL
        });

        const comment = await newComment.save();
        res.status(201).json(comment);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// @route   GET /api/comments/:postId
// @desc    Get all comments for a specific post (Public)
router.get("/:postId", async (req, res) => {
    try {
        // Find comments linked to this exact post, and swap the author ID for their real name!
        const comments = await Comment.find({ post: req.params.postId })
                                      .populate("author", "name")
                                      .sort({ createdAt: -1 }); // Newest comments first
        res.json(comments);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

module.exports = router;