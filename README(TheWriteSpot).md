# 📝 TheWriteSpot - Blogging Application

A full-stack blogging platform built with Node.js, Express, and MongoDB that enables users to create, share, and engage with blog posts through an intuitive and responsive interface.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Routes](#api-routes)
- [Database Models](#database-models)
- [Screenshots](#screenshots)
- [Future Enhancements](#future-enhancements)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

**TheWriteSpot** is a modern blogging platform that provides a seamless experience for content creators and readers. The application implements secure authentication, file uploads, and a commenting system, making it a complete solution for blogging needs.

## ✨ Features

### User Management
- 🔐 **User Authentication & Authorization** - Secure JWT-based authentication system
- 👤 **User Registration & Login** - Complete user account management
- 🖼️ **Profile Image Upload** - Users can personalize their profiles with custom images
- 🔑 **Password Reset Functionality** - Email-based password recovery system
- 🚪 **Logout Functionality** - Secure session termination

### Blog Management
- ✍️ **Create Blog Posts** - Rich text editor for creating engaging content
- 📸 **Cover Image Upload** - Add visual appeal with blog cover images
- 📖 **View All Blogs** - Browse through all published blogs on the homepage
- 🔍 **Individual Blog View** - Detailed view for each blog post
- 👥 **Author Information** - Display blog author details

### Engagement
- 💬 **Comments System** - Users can comment on blog posts
- 📅 **Timestamps** - Automatic tracking of creation and update times
- 👨‍💼 **User Roles** - Support for USER and ADMIN roles

### Security
- 🔒 **Password Hashing** - Secure password storage using HMAC-SHA256 with salt
- 🍪 **Cookie-based Sessions** - Secure session management
- 🛡️ **Authentication Middleware** - Protected routes for authenticated users only

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js v5.1.0
- **Template Engine:** EJS v3.1.10
- **Database:** MongoDB with Mongoose ODM v8.15.1

### Authentication & Security
- **JWT:** JSON Web Tokens (jsonwebtoken v9.0.2)
- **Password Hashing:** Node.js Crypto module
- **Cookie Parsing:** cookie-parser v1.4.7

### File Upload
- **Multer:** v2.0.1 for handling multipart/form-data

### Email Services
- **Nodemailer:** v7.0.3 for email functionality (password reset)

### Environment Management
- **dotenv:** v16.5.0 for environment variable management

### Development Tools
- **Nodemon:** v3.1.10 for development auto-restart

## 📁 Project Structure

```
TheWriteSpot-BloggingApp/
│
├── app.js                      # Main application entry point
├── package.json                # Project dependencies and scripts
│
├── controllers/                # Route controllers
│   └── user.js                 # User-related business logic
│
├── middlewares/                # Custom middleware
│   └── authentication.js       # JWT authentication middleware
│
├── models/                     # Database schemas
│   ├── blog.js                 # Blog post schema
│   ├── comments.js             # Comment schema
│   └── user.js                 # User schema with password hashing
│
├── routes/                     # API route definitions
│   ├── blog.js                 # Blog-related routes
│   └── user.js                 # User-related routes
│
├── services/                   # Business logic services
│   └── auth.js                 # JWT token generation & validation
│
├── views/                      # EJS templates
│   ├── addBlog.ejs             # Create new blog page
│   ├── blog.ejs                # Individual blog view
│   ├── home.ejs                # Homepage with all blogs
│   ├── login.ejs               # Login page
│   ├── resetPassword.ejs       # Password reset page
│   ├── signup.ejs              # Registration page
│   └── partials/               # Reusable template components
│       ├── head.ejs
│       ├── nav.ejs
│       └── script.ejs
│
└── public/                     # Static assets
    ├── css/                    # Stylesheets
    │   ├── blog.css
    │   ├── home.css
    │   ├── main.css
    │   └── nav.css
    ├── images/                 # User profile images
    └── uploads/                # Blog cover images
```

## 📦 Prerequisites

Before running this application, ensure you have the following installed:

- **Node.js** (v14.x or higher)
- **npm** (v6.x or higher)
- **MongoDB** (v4.x or higher) - Local installation or MongoDB Atlas account
- **Git** (for cloning the repository)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/TheWriteSpot-BloggingApp.git
   cd TheWriteSpot-BloggingApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create uploads directories** (if not exists)
   ```bash
   mkdir -p public/uploads
   mkdir -p public/images
   ```

## ⚙️ Configuration

1. **Create a `.env` file** in the root directory:
   ```env
   PORT=8000
   MONGO_URL=mongodb://localhost:27017/thewritespot
   
   # For MongoDB Atlas (alternative)
   # MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/thewritespot
   
   # Email Configuration (for password reset)
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-specific-password
   ```

2. **Update JWT Secret** (Optional but Recommended)
   - Navigate to `services/auth.js`
   - Replace the `secretKey` with your own secure secret

3. **MongoDB Setup**
   - Ensure MongoDB is running locally, or
   - Set up a MongoDB Atlas cluster and update the `MONGO_URL` in `.env`

## 🎮 Running the Application

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The application will start at `http://localhost:8000`

## 🌐 API Routes

### User Routes (`/user`)

| Method | Endpoint | Description | Authentication Required |
|--------|----------|-------------|-------------------------|
| GET | `/user/signup` | Render signup page | No |
| POST | `/user/signup` | Register new user | No |
| GET | `/user/login` | Render login page | No |
| POST | `/user/login` | Authenticate user | No |
| GET | `/user/logout` | Logout user | Yes |
| GET | `/user/reset-password` | Render password reset page | No |
| POST | `/user/reset-password` | Handle password reset | No |
| GET | `/user/userProfile` | View user profile | Yes |

### Blog Routes (`/blog`)

| Method | Endpoint | Description | Authentication Required |
|--------|----------|-------------|-------------------------|
| GET | `/blog/add-new` | Render create blog page | Yes |
| POST | `/blog/add-new` | Create new blog post | Yes |
| GET | `/blog/:id` | View specific blog | No |
| POST | `/blog/comment/:blogId` | Add comment to blog | Yes |

### Home Route

| Method | Endpoint | Description | Authentication Required |
|--------|----------|-------------|-------------------------|
| GET | `/` | Homepage with all blogs | No |

## 🗄️ Database Models

### User Schema
```javascript
{
  fullName: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  salt: String,
  profileImageURL: String (default provided),
  role: String (enum: ["USER", "ADMIN"], default: "USER"),
  resetToken: String,
  resetTokenExpiration: Date,
  timestamps: true
}
```

### Blog Schema
```javascript
{
  title: String (required),
  body: String (required),
  coverImageURL: String,
  createdBy: ObjectId (ref: "user", required),
  timestamps: true
}
```

### Comment Schema
```javascript
{
  content: String (required),
  blogId: ObjectId (ref: "blog", required),
  createdBy: ObjectId (ref: "user", required),
  timestamps: true
}
```

## 📸 Screenshots

<!-- Add your application screenshots here -->
*Coming soon...*

## 🔮 Future Enhancements

- [ ] Implement blog editing and deletion functionality
- [ ] Add search functionality for blogs
- [ ] Implement pagination for blog listings
- [ ] Add categories/tags for blogs
- [ ] Implement like/upvote system
- [ ] Add user profile editing
- [ ] Implement email verification
- [ ] Add social media sharing
- [ ] Implement rich text editor (WYSIWYG)
- [ ] Add admin dashboard
- [ ] Implement comment moderation
- [ ] Add API rate limiting
- [ ] Deploy to cloud platform (Heroku/AWS/Vercel)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Dhyey Thummar**

- GitHub: [@dhyeythummar09](https://github.com/dhyeythummar09)
- LinkedIn: [dhyeythummar9](https://linkedin.com/in/dhyeythummar9)

## 🙏 Acknowledgments

- Express.js team for the excellent framework
- MongoDB team for the robust database
- All open-source contributors whose packages made this project possible

---

⭐ If you found this project helpful, please give it a star!

**Made with ❤️ by Dhyey Thummar**
