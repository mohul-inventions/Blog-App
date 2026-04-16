const API_URL = "http://localhost:5000/api";

// 1. Fetch and display all blog posts
async function loadPosts() {
    try {
        const response = await fetch(`${API_URL}/posts`);
        const posts = await response.json();
        const container = document.getElementById("posts-container");
        container.innerHTML = "";

        posts.forEach(post => {
            const postEl = document.createElement("div");
            postEl.className = "post-card";
            postEl.innerHTML = `
                <h2>${post.title}</h2>
                <p class="author">By: ${post.author.name}</p>
                <p class="content">${post.content}</p>
                
                <button class="toggle-btn" onclick="toggleComments('${post._id}')">
                    💬 View Comments
                </button>
                
                <div id="comments-${post._id}" class="comments-section" style="display: none;">
                    <div class="comments-list">Loading comments...</div>
                    
                    <div class="add-comment">
                        <h4>Leave a Comment</h4>
                        <input type="text" id="token-${post._id}" placeholder="🔑 Paste your JWT Token here to authorize">
                        <textarea id="new-comment-${post._id}" rows="3" placeholder="Write your comment..."></textarea>
                        <button class="submit-btn" onclick="postComment('${post._id}')">Post Comment</button>
                    </div>
                </div>
            `;
            container.appendChild(postEl);
        });
    } catch (error) {
        console.error("Error loading posts:", error);
    }
}

// 2. Show/Hide comments section and load the comments
async function toggleComments(postId) {
    const section = document.getElementById(`comments-${postId}`);
    
    if (section.style.display === "none") {
        section.style.display = "block";
        await fetchComments(postId);
    } else {
        section.style.display = "none";
    }
}

// 3. Fetch comments for a specific post from the database
async function fetchComments(postId) {
    const response = await fetch(`${API_URL}/comments/${postId}`);
    const comments = await response.json();
    const list = document.querySelector(`#comments-${postId} .comments-list`);

    if (comments.length === 0) {
        list.innerHTML = "<p>No comments yet. Be the first!</p>";
        return;
    }

    // Map through the comments and display the author's name and text
    list.innerHTML = comments.map(c => `
        <div class="comment">
            <strong>👤 ${c.author.name}</strong>: ${c.text}
        </div>
    `).join("");
}

// 4. Submit a new comment using the JWT token
async function postComment(postId) {
    const token = document.getElementById(`token-${postId}`).value;
    const text = document.getElementById(`new-comment-${postId}`).value;

    if (!token || !text) {
        alert("Please provide both your JWT Token and a comment!");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/comments/${postId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-auth-token": token // Send the bouncer our wristband!
            },
            body: JSON.stringify({ text })
        });

        if (response.ok) {
            // Clear the text box and refresh the comments
            document.getElementById(`new-comment-${postId}`).value = "";
            fetchComments(postId);
        } else {
            alert("Failed to post comment. Make sure your token is valid and hasn't expired!");
        }
    } catch (error) {
        console.error("Error posting comment:", error);
    }
}

// Start the app!
loadPosts();