# N5 - REST-style API

A simple REST API for a **students** resource, built with Node.js and the built-in `http` module. The data is stored in an array inside the program, so no database is needed. The data resets every time the server restarts.

## How to Run

```bash
cd n5-api
node server.js
```

The API runs at `http://localhost:3000`.

## Student Format

```json
{
  "id": 1,
  "name": "Juan Dela Cruz",
  "course": "BSIT",
  "year": 4
}
```

`name` and `course` are required. `year` is optional and must be a number. The `id` is assigned by the server.

## Endpoints

| Method | Endpoint | What it does | Success | Errors |
|---|---|---|---|---|
| GET | `/api/students` | Returns all students. | 200 | - |
| GET | `/api/students/:id` | Returns one student. | 200 | 404 if the id does not exist |
| POST | `/api/students` | Adds a new student from the JSON body and returns it. | 201 | 400 if the body is invalid |
| PUT | `/api/students/:id` | Updates an existing student with the fields in the JSON body. | 200 | 404 if the id does not exist, 400 if the body is invalid |
| DELETE | `/api/students/:id` | Removes a student. | 200 | 404 if the id does not exist |

All responses are JSON. Any other URL returns a 404 JSON message.

## Example Requests

```bash
# Get all students
curl http://localhost:3000/api/students

# Get one student
curl http://localhost:3000/api/students/1

# Add a student
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name": "Ana Lopez", "course": "BSIT", "year": 4}'

# Update a student
curl -X PUT http://localhost:3000/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{"year": 3}'

# Delete a student
curl -X DELETE http://localhost:3000/api/students/2
```

On Windows PowerShell, use `curl.exe` instead of `curl`, or use `Invoke-RestMethod`:

```powershell
Invoke-RestMethod -Uri http://localhost:3000/api/students -Method Post -ContentType "application/json" -Body '{"name":"Ana Lopez","course":"BSIT","year":4}'
```
