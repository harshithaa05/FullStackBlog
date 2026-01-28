# Full Stack Blog Application
A dynamic, multi-user blog platform built using the MVC (Model-View-Controller) architecture. This application allows users to create, read, and manage blog posts with secure authentication.

## Features
User Authentication: Secure login and registration using Passport.js.

Session Management: Keeps users logged in across sessions.

Full CRUD Functionality: Authenticated users can Create, Read, Update, and Delete blog posts.

Responsive UI: Styled with EJS and CSS for a seamless experience on all devices.

Database Integration: Uses MongoDB Atlas for persistent data storage.

## Tech Stack
Frontend: EJS (Embedded JavaScript), Bootstrap5 , JavaScript

Backend: Node.js, Express.js

Database: MongoDB with Mongoose ODM

Authentication: Passport.js (Local Strategy)

Other Tools: Dotenv, Method-Override, Express-Session

## Installation & Setup

1.Clone the repository:
git clone https://github.com/harshithaa05/FullStackBlog.git
cd FullStackBlog

2.Install dependencies:
npm install

3.Environment Variables: Create a .env file in the root directory and add:
MONGODB_URL=your_mongodb_connection_string
PORT=1092

4.Run the application:
npm start
