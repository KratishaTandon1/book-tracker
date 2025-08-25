# Book Tracker App
A full-stack web application for tracking books in your reading list. This application allows you to add new books with a title and author, upload an associated file (like a PDF or EPUB), view your list, open the file, and delete books.

The entire application is containerized with Docker for easy setup and deployment.

# ✨ Features
**List Books** : View all the books in your reading list on a clean, simple interface.

**Add New Book**: A form to add a new book with a title and author.

**File Uploads**: Optionally upload a file (e.g., PDF, EPUB) for each book.

**Open/Download File**: Directly open or download the associated file from the book list.

**Delete Book**: Remove a book from your list. This also deletes the associated file from the server.

**REST API**: A backend API built with NestJS to handle all book-related operations.

**Dockerized**: The entire stack (Frontend, Backend, Database) is containerized for one-command setup.

# 🛠️ Tech Stack
**Frontend:** Next.js, React, Tailwind CSS

**Backend:** NestJS, TypeORM

**Database:** PostgreSQL

**Containerization:** Docker, Docker Compose

# 🚀 Getting Started
You can run this project in two ways: with Docker (recommended for ease of use) or locally on your machine.

# Prerequisites
Make sure you have the following installed on your system:

Node.js (v18 or later)

Docker and Docker Compose

NestJS CLI: npm install -g @nestjs/cli

# Running with Docker (Recommended)
This is the simplest way to get the entire application running.

Clone the repository:

git clone https://github.com/your-username/project.git
cd project

# Run Docker Compose:
This single command will build the images for the frontend and backend, and start the database, backend, and frontend containers.

docker-compose up --build

Access the application:

The frontend will be available at http://localhost:3000.

The backend API will be available at http://localhost:3001.

# To stop the application, open a new terminal and run docker-compose down.

# Running Locally (Without Docker)
If you prefer to run the services directly on your machine, follow these steps.

Start Your Database:

Make sure you have PostgreSQL installed and running on your machine.

Create a new, empty database named bookdb.

Configure and Run the Backend:

Navigate to the backend directory: cd api

Install dependencies: npm install

Open src/app.module.ts and update the password field with your PostgreSQL password.

# Start the backend server: npm run start:dev

The API will be running on http://localhost:3001.

# Run the Frontend:

Open a new terminal and navigate to the frontend directory: cd client

# Install dependencies: npm install

# Start the frontend server: npm run dev

The application will be running on http://localhost:3000.

API Endpoints
The backend provides the following REST API endpoints:

Method

Route

Description

GET

/books

Get a list of all books.

POST

/books

Add a new book (with optional file).

GET

/books/:id

Get a single book by its ID.

DELETE

/books/:id

Delete a book by its ID.

