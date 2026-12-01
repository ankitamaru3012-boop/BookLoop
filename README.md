# BookLoop – Give Books a Second Life

## About the Project

BookLoop is a community-based book exchange platform that encourages people to reuse, exchange, donate, and sell pre-owned books at affordable prices.

The platform helps readers discover books and connect with other people in their community.

## Main Features

- **Browse Books:** View available books with their covers, authors, categories, and prices.
- **Search Books:** Search books by title or author.
- **Category Filtering:** Browse Exchange, Donation, and Low-cost Selling books.
- **List a Book:** Add a book with its details and cover image.
- **Book Details:** View complete information about a selected book.
- **Send Requests:** Send a request to the owner of an available book.
- **My Requests:** View requests sent by the user.
- **Received Requests:** View requests received by the book owner.
- **Request Management:** Accept or reject incoming requests.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap 5
- Axios
- React Router

**Backend**
- PHP
- MySQL
- MySQLi

**Development Tools**
- Visual Studio Code
- WAMP Server
- phpMyAdmin
- Git and GitHub
- Vite

## Project Structure

```text
BookLoop/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── data/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── backend/
    ├── api/
    │   ├── db.php
    │   ├── get_books.php
    │   ├── add_book.php
    │   ├── send_request.php
    │   ├── get_my_requests.php
    │   ├── get_received_requests.php
    │   └── update_request_status.php
    │
    └── uploads/
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ankitamaru3012-boop/BookLoop.git
```

### 2. Set Up the Frontend

Open the frontend folder in the terminal:

```bash
cd BookLoop/frontend
npm install
```

### 3. Set Up the Backend

- Install and start WAMP Server.
- Place the BookLoop project inside the WAMP `www` directory.
- Start Apache and MySQL.
- Open phpMyAdmin.
- Create a database named `bookloop_db`.
- Create the required `users`, `books`, and `book_requests` tables.
- Add the required sample user records.
- Check the database connection settings in `backend/api/db.php`.

### 4. Run the Project

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

The PHP API is served through:

```text
http://localhost/BookLoop/backend/api/
```

## Database Tables

**users**
- user_id
- name
- email
- password
- phone
- created_at

**books**
- book_id
- user_id
- title
- author
- category
- description
- book_type
- price
- status
- image
- created_at

**book_requests**
- request_id
- book_id
- requester_id
- message
- request_status
- created_at

## Testing

The following major functions were tested during development:

- Home page loading
- Displaying books from the database
- Searching by title and author
- Category filtering
- Adding books with cover images
- Required field and image validation
- Viewing book details
- Sending book requests
- Preventing requests for one's own books
- Displaying sent and received requests
- Accepting and rejecting requests

## Current Limitations

- The project currently uses demo user IDs in the PHP APIs.
- User registration and login are not implemented.
- Real user authentication and authorization are future improvements.
- Book exchange and pickup arrangements are coordinated outside the platform.
- Online payments and delivery services are not included.

## Future Enhancements

- User registration and login
- User profile management
- Dynamic user authentication
- Book request notifications
- Advanced search and filtering
- Improved book recommendation features

## Project Motto

**Give Books a Second Life.**

BookLoop aims to make reading more accessible while encouraging book reuse and community sharing.

## GitHub Repository

https://github.com/ankitamaru3012-boop/BookLoop
