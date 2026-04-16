const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
    text: { type: String, required: true },
    // A comment must be linked to the User who wrote it...
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    // ...AND it must be linked to the specific Blog Post it belongs to!
    post: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true }
}, { timestamps: true });

module.exports = mongoose.model("Comment", commentSchema);