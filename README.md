# Task Management System (Node.js & MongoDB)

A beginner-friendly REST API to manage tasks, built with Node.js, Express.js, MongoDB Atlas and Mongoose.

## Features

- Create, view, update and delete tasks (CRUD)
- View a single task by ID
- Input validation (required title, allowed status and priority values)
- Invalid MongoDB ID handling (400) and task-not-found handling (404)
- Filter by status and priority
- Search by title
- Sort by creation date or due date
- Task statistics

## Tech Stack

Node.js, Express.js, MongoDB Atlas, Mongoose, dotenv, Nodemon, Postman, Git and GitHub.

## Folder Structure

```
task-management-system/
├── config/db.js                    # MongoDB connection
├── models/taskModel.js             # Task schema and model
├── controllers/taskController.js   # Logic for each endpoint
├── routes/taskRoutes.js            # URL -> controller mapping
├── middleware/errorMiddleware.js   # 404 and error handling
├── server.js                       # App entry point
├── .env.example                    # Sample environment variables
├── .gitignore
├── package.json
└── README.md
```

## Task Fields

| Field       | Type   | Notes                                              |
|-------------|--------|----------------------------------------------------|
| _id         | ObjectId | Auto generated                                   |
| title       | String | Required, 3 to 100 characters                      |
| description | String | Optional, max 500 characters                       |
| status      | String | Pending (default), In Progress, Completed          |
| priority    | String | Low, Medium (default), High                        |
| dueDate     | Date   | Optional                                           |
| createdAt   | Date   | Auto generated                                     |
| updatedAt   | Date   | Auto updated                                       |

## Setup

1. Install Node.js (v18 or above) and create a free MongoDB Atlas cluster.
2. Clone the repository and open the folder.
3. Install packages:
   ```
   npm install
   ```
4. Copy `.env.example` to a new file named `.env` and fill in your values:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_atlas_connection_string
   ```
5. Run in development mode (auto restart with Nodemon):
   ```
   npm run dev
   ```
   Or run normally:
   ```
   npm start
   ```

Expected console output:
```
Server running on port 5000
MongoDB connected: <your-cluster-host>
```

## API Endpoints

| Method | URL                              | Description            | Success Code |
|--------|----------------------------------|------------------------|--------------|
| GET    | /                                | Server status          | 200          |
| POST   | /api/tasks                       | Create a task          | 201          |
| GET    | /api/tasks                       | Get all tasks          | 200          |
| GET    | /api/tasks/:id                   | Get one task           | 200          |
| PATCH  | /api/tasks/:id                   | Update a task          | 200          |
| DELETE | /api/tasks/:id                   | Delete a task          | 200          |
| GET    | /api/tasks?status=Pending        | Filter by status       | 200          |
| GET    | /api/tasks?priority=High         | Filter by priority     | 200          |
| GET    | /api/tasks?search=assignment     | Search by title        | 200          |
| GET    | /api/tasks?sort=latest           | Sort tasks             | 200          |
| GET    | /api/tasks/stats                 | Task statistics        | 200          |

Sort values: `latest` (default), `oldest`, `dueDate`, `dueDateDesc`.
You can combine query parameters, for example `/api/tasks?status=Pending&priority=High&sort=dueDate`.

`/api/tasks/stats` is defined before `/api/tasks/:id` in the routes file so that "stats" is not treated as an ID.

## Example Requests

### Create a task
`POST /api/tasks`
```json
{
  "title": "Finish DBMS assignment",
  "description": "Complete questions 1 to 10",
  "priority": "High",
  "dueDate": "2026-12-20"
}
```
Response `201`:
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "...",
    "title": "Finish DBMS assignment",
    "description": "Complete questions 1 to 10",
    "status": "Pending",
    "priority": "High",
    "dueDate": "2026-12-20T00:00:00.000Z",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

### Update a task
`PATCH /api/tasks/<task_id>`
```json
{ "status": "Completed" }
```

### Statistics
`GET /api/tasks/stats`
```json
{
  "success": true,
  "data": {
    "total": 5,
    "byStatus": { "pending": 2, "inProgress": 2, "completed": 1 },
    "byPriority": { "low": 1, "medium": 2, "high": 2 },
    "overdue": 1
  }
}
```

## Error Responses

| Situation                         | Status | Message example                                 |
|-----------------------------------|--------|-------------------------------------------------|
| Missing title                     | 400    | Title is required                               |
| Wrong status value                | 400    | Status must be Pending, In Progress or Completed |
| Invalid task ID (e.g. /api/tasks/123) | 400 | Invalid task ID                                 |
| Task does not exist               | 404    | Task not found                                  |
| Unknown route                     | 404    | Route not found: GET /abc                       |
| Broken JSON body                  | 400    | Invalid JSON in request body                    |

All errors use this format:
```json
{ "success": false, "message": "Task not found" }
```

## Deployment (Render + MongoDB Atlas)

1. Push the project to a public GitHub repository (make sure `.env` is NOT pushed).
2. In MongoDB Atlas: create a database user, and under Network Access allow access from the internet (0.0.0.0/0) so Render can connect.
3. On Render create a new **Web Service**, connect the GitHub repo.
4. Build command: `npm install`  Start command: `npm start`
5. Add environment variable `MONGO_URI` in the Render dashboard (do not put it in the code).
6. Deploy and open the Render URL. The `/` route should show the status message.

## Security Notes

- Database credentials are stored only in `.env`, which is listed in `.gitignore`.
- Only `.env.example` (with placeholder values) is pushed to GitHub.
- Only the allowed task fields (title, description, status, priority, dueDate) are accepted from the request body.

## AI Assistance Disclosure

This project was prepared with the help of an AI assistant (Claude by Anthropic) for the initial code and project structure. I reviewed the code, learned how each file works, and will be able to explain it. 

> Before submitting: edit this section to describe honestly what you wrote, changed or tested yourself.

## Author

Your Name – College Milestone Project
