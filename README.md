# Library Management System API

A RESTful backend API for managing library **Books** and **Members**, built with Node.js, Express.js, MongoDB Atlas, and Mongoose.

## Features

- Full CRUD operations for **Books** (`/api/books`) and **Members** (`/api/members`)
- Schema validation with Mongoose (required fields, trimmed strings, integer and dynamic year range check for `publishedYear`, email format validation and lowercase normalization)
- Duplicate prevention for Book **ISBN** and Member **email** (`HTTP 409 Conflict`)
- Request body validation (rejects non-object JSON payloads, empty updates, and unsupported fields)
- Invalid MongoDB `ObjectId` detection (`HTTP 400 Bad Request`)
- Centralized JSON error handling (including malformed JSON payloads and unknown routes returning `HTTP 404`)
- Environment-based configuration with `.env` excluded from Git

## Technologies Used

- **Node.js** (CommonJS)
- **Express.js** (`^5.3.0`)
- **MongoDB Atlas**
- **Mongoose** (`^9.14.2`)
- **dotenv** (`^18.0.10`)
- **nodemon** (`^3.1.15`, dev dependency)
- **Thunder Client** (VS Code extension for API testing)

## Project Structure

```text
library-management-system-api/
├── config/
│   └── db.js                   # MongoDB Atlas connection setup
├── controllers/
│   ├── bookController.js       # Book CRUD handlers
│   └── memberController.js     # Member CRUD handlers
├── middleware/
│   └── errorHandler.js         # 404 not-found and JSON error handlers
├── models/
│   ├── Book.js                 # Book Mongoose schema & model
│   └── Member.js               # Member Mongoose schema & model
├── routes/
│   ├── bookRoutes.js           # /api/books route definitions
│   └── memberRoutes.js         # /api/members route definitions
├── .gitignore
├── package.json
├── README.md
└── server.js                   # Application entry point
```

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Kazuno2/library-management-system-api.git
   cd library-management-system-api
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

## MongoDB Atlas Configuration

1. Create or log in to your account on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a cluster (the free M0 tier works for development).
3. Under **Database Access**, create a database user with read/write permissions and remember the username and password.
4. Under **Network Access**, add your current IP address (or configure appropriate development access).
5. Click **Connect** on your cluster, choose **Drivers** (Node.js), and copy the connection string.
6. Replace the placeholder username, password, and database name in the connection string with your own values.

## Environment Variable Setup

Create a `.env` file in the root of the project using placeholders like these (never commit real credentials):

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>?retryWrites=true&w=majority
PORT=5000
```

- `MONGO_URI` (required): Your MongoDB Atlas connection string.
- `PORT` (optional): Port the server listens on. Defaults to `5000`.

> **Note:** `.env` is listed in `.gitignore` and must never be committed to version control.

## Running the Server

Start the development server (auto-reloads on file changes with `nodemon`):

```bash
npm run dev
```

Start the server without `nodemon`:

```bash
npm start
```

When startup succeeds, you should see:

```text
MongoDB Atlas connected successfully!
Server is running on port 5000
```

The API base URL is `http://localhost:5000`.

---

## API Endpoints

### Health / Welcome Route

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Returns a welcome message confirming the API is running |

Example response (`200 OK`):

```json
{
  "success": true,
  "message": "Welcome to the Library Management System API!"
}
```

---

### Books (`/api/books`)

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/books` | Create a new book |
| `GET` | `/api/books` | Retrieve all books |
| `GET` | `/api/books/:id` | Retrieve a single book by ID |
| `PUT` | `/api/books/:id` | Update an existing book by ID |
| `DELETE` | `/api/books/:id` | Delete a book by ID |

**Allowed Book Fields:**

| Field | Type | Rules |
| --- | --- | --- |
| `title` | String | Required, trimmed |
| `author` | String | Required, trimmed |
| `isbn` | String | Required, unique, trimmed |
| `publishedYear` | Number | Required, whole number, `>= 0` and `<=` current year |
| `availability` | Boolean | Optional, defaults to `true` |

#### Example: Create a Book (`POST /api/books`)

Request body:

```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "isbn": "978-0132350884",
  "publishedYear": 2008,
  "availability": true
}
```

Response (`201 Created`):

```json
{
  "success": true,
  "message": "Book created successfully",
  "data": {
    "_id": "660f1a2b3c4d5e6f7a8b9c0d",
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "isbn": "978-0132350884",
    "publishedYear": 2008,
    "availability": true,
    "createdAt": "2027-01-01T12:00:00.000Z",
    "updatedAt": "2027-01-01T12:00:00.000Z",
    "__v": 0
  }
}
```

#### Example: Update a Book (`PUT /api/books/:id`)

Partial updates are supported. Empty bodies and unsupported fields are rejected with `400 Bad Request`.

Request body:

```json
{
  "title": "Clean Code (Updated Edition)",
  "availability": false
}
```

Response (`200 OK`):

```json
{
  "success": true,
  "message": "Book updated successfully",
  "data": {
    "_id": "660f1a2b3c4d5e6f7a8b9c0d",
    "title": "Clean Code (Updated Edition)",
    "author": "Robert C. Martin",
    "isbn": "978-0132350884",
    "publishedYear": 2008,
    "availability": false,
    "createdAt": "2027-01-01T12:00:00.000Z",
    "updatedAt": "2027-01-01T12:05:00.000Z",
    "__v": 0
  }
}
```

#### Example: Get All Books (`GET /api/books`)

Response (`200 OK`):

```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "660f1a2b3c4d5e6f7a8b9c0d",
      "title": "Clean Code",
      "author": "Robert C. Martin",
      "isbn": "978-0132350884",
      "publishedYear": 2008,
      "availability": true,
      "createdAt": "2027-01-01T12:00:00.000Z",
      "updatedAt": "2027-01-01T12:00:00.000Z",
      "__v": 0
    }
  ]
}
```

#### Example: Delete a Book (`DELETE /api/books/:id`)

Response (`200 OK`):

```json
{
  "success": true,
  "message": "Book deleted successfully"
}
```

---

### Members (`/api/members`)

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/members` | Create a new member |
| `GET` | `/api/members` | Retrieve all members |
| `GET` | `/api/members/:id` | Retrieve a single member by ID |
| `PUT` | `/api/members/:id` | Update an existing member by ID |
| `DELETE` | `/api/members/:id` | Delete a member by ID |

**Allowed Member Fields:**

| Field | Type | Rules |
| --- | --- | --- |
| `name` | String | Required, trimmed |
| `email` | String | Required, unique, lowercased, trimmed, valid email format |
| `phone` | String | Required, trimmed |

#### Example: Create a Member (`POST /api/members`)

Request body:

```json
{
  "name": "Alice Reader",
  "email": "alice@example.com",
  "phone": "555-0101"
}
```

Response (`201 Created`):

```json
{
  "success": true,
  "message": "Member created successfully",
  "data": {
    "_id": "660f1a2b3c4d5e6f7a8b9c0e",
    "name": "Alice Reader",
    "email": "alice@example.com",
    "phone": "555-0101",
    "createdAt": "2027-01-01T12:10:00.000Z",
    "updatedAt": "2027-01-01T12:10:00.000Z",
    "__v": 0
  }
}
```

#### Example: Update a Member (`PUT /api/members/:id`)

Partial updates are supported. Empty bodies and unsupported fields are rejected with `400 Bad Request`.

Request body:

```json
{
  "name": "Alice Updated",
  "phone": "555-0202"
}
```

Response (`200 OK`):

```json
{
  "success": true,
  "message": "Member updated successfully",
  "data": {
    "_id": "660f1a2b3c4d5e6f7a8b9c0e",
    "name": "Alice Updated",
    "email": "alice@example.com",
    "phone": "555-0202",
    "createdAt": "2027-01-01T12:10:00.000Z",
    "updatedAt": "2027-01-01T12:15:00.000Z",
    "__v": 0
  }
}
```

#### Example: Get All Members (`GET /api/members`)

Response (`200 OK`):

```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "660f1a2b3c4d5e6f7a8b9c0e",
      "name": "Alice Reader",
      "email": "alice@example.com",
      "phone": "555-0101",
      "createdAt": "2027-01-01T12:10:00.000Z",
      "updatedAt": "2027-01-01T12:10:00.000Z",
      "__v": 0
    }
  ]
}
```

#### Example: Delete a Member (`DELETE /api/members/:id`)

Response (`200 OK`):

```json
{
  "success": true,
  "message": "Member deleted successfully"
}
```

---

## Status Codes & Error Responses

All error responses return JSON in the format:

```json
{
  "success": false,
  "message": "Description of the error"
}
```

| Status Code | Meaning | When It Occurs |
| --- | --- | --- |
| `200 OK` | Success | `GET`, `PUT`, or `DELETE` completed successfully |
| `201 Created` | Created | New Book or Member created via `POST` |
| `400 Bad Request` | Invalid Request | Missing required fields, invalid field values/types, decimal or out-of-range `publishedYear`, invalid email format, unsupported fields, empty update body, non-object JSON body, malformed JSON, or invalid MongoDB `ObjectId` |
| `404 Not Found` | Not Found | Book or Member ID does not exist, or unknown route |
| `409 Conflict` | Duplicate Record | Book ISBN or Member email already exists (email comparison is case-insensitive) |
| `500 Internal Server Error` | Server Error | Unexpected database or server error |

---

## Testing with Thunder Client

1. Install the **Thunder Client** extension in VS Code.
2. Start the API server with `npm run dev`.
3. Open Thunder Client and click **New Request**.
4. For `POST` and `PUT` requests:
   - Set the **Body** tab to **JSON**.
   - Thunder Client automatically sets `Content-Type: application/json`.
5. Suggested tests to run for both `/api/books` and `/api/members`:
   - `POST` a valid record → expect `201 Created` and copy the returned `_id`.
   - `POST` again with the same `isbn` (books) or `email` (members, try uppercase too) → expect `409 Conflict`.
   - `POST` with missing required fields or invalid values (future/negative/decimal `publishedYear`, invalid email) → expect `400 Bad Request`.
   - `POST` with an extra unsupported field or malformed JSON → expect `400 Bad Request` (JSON response).
   - `GET` the collection URL → expect `200 OK` with `count` and `data`.
   - `GET` with the saved `:id` → expect `200 OK`.
   - `GET` with an invalid ID (e.g., `/api/books/invalid-id`) → expect `400 Bad Request`.
   - `GET` with a valid but nonexistent ObjectId (e.g., `000000000000000000000000`) → expect `404 Not Found`.
   - `PUT` with a valid partial JSON body → expect `200 OK`.
   - `PUT` with an empty `{}` body or unsupported field → expect `400 Bad Request`.
   - `DELETE` with the saved `:id` → expect `200 OK`.
   - `GET` the deleted `:id` → expect `404 Not Found`.
   - `GET` an unknown route (e.g., `/api/unknown`) → expect `404 Not Found` (JSON response).
