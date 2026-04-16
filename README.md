# Thiranex Task 4: Blog Platform with Comments

A full-stack blogging platform built for Thiranex. This application demonstrates advanced relational database management, allowing users to authenticate securely, publish blog posts, and leave comments on specific posts.

## 🚀 Features Included
* **Advanced Data Relationships:** MongoDB schemas linking Users to Posts, and Comments to both Users and Posts.
* **RESTful API:** Complete CRUD operations for blog posts and commenting systems.
* **Security:** User Authentication & Authorization using JWT and bcryptjs.
* **Dynamic Frontend:** Vanilla JavaScript UI that fetches posts and securely submits new comments using token authorization.

## 📂 Project Structure

```text
Blog-App/
│
├── client/                 # Frontend User Interface
│   ├── index.html          # Main blog reading layout
│   ├── script.js           # API fetching, DOM manipulation, and comment submission
│   └── style.css           # Modern, responsive blog styling
│
├── middleware/             # Custom Express Middleware
│   └── auth.js             # Verifies JWT wristbands to protect posting/commenting
│
├── models/                 # MongoDB Database Schemas
│   ├── Comment.js          # Links text to a User ID and a specific Post ID
│   ├── Post.js             # Links blog content to a User ID (Author)
│   └── User.js             # Secures user credentials (hashed password)
│
├── routes/                 # Express API Endpoints
│   ├── auth.js             # /api/auth (Register & Login)
│   ├── comment.js          # /api/comments/:postId (Create & Read comments)
│   └── post.js             # /api/posts (Create & Read posts)
│
├── server.js               # Main entry point for the Node.js backend
├── package.json            # Project metadata and dependencies
└── README.md               # Documentation

### **Step 2: Package and Submit**
Just like you did for Task 3:
1. Make sure you create a `.gitignore` file with `node_modules/` inside it (if you are putting this on GitHub).
2. **Delete the `node_modules` folder** from your VS Code sidebar.
3. Right-click your `Blog-App` folder and **Compress to ZIP**.
4. Rename it to something like `Mohul_Task4_BlogPlatform.zip` and upload it to the Thiranex portal!

You have crushed two massive full-stack applications back-to-back. Take a well-deserved break! Let me know if you need any help when you start your next task.