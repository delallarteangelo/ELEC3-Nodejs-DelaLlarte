
/*
 * Full Name: Angelo V. Dela Llarte
 * Section: IV-BSIT-A
 * Activity Code: N5: REST-style API
 * Date: November 29, 2026
 */


const http = require('http');

const PORT = 3000;

// In-memory data (no database needed)
let students = [
  { id: 1, name: 'Juan Dela Cruz', course: 'BSIT', year: 4 },
  { id: 2, name: 'Maria Santos', course: 'BSIT', year: 3 },
  { id: 3, name: 'Pedro Reyes', course: 'BSCS', year: 2 },
];
let nextId = 4;

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

// Reads the request body and parses it as JSON
function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

// Returns an error message if the student data is invalid, otherwise null
function validate(data, requireAll) {
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    return 'Request body must be a JSON object';
  }
  if (requireAll || 'name' in data) {
    if (typeof data.name !== 'string' || data.name.trim() === '') {
      return 'name is required and must be a non-empty string';
    }
  }
  if (requireAll || 'course' in data) {
    if (typeof data.course !== 'string' || data.course.trim() === '') {
      return 'course is required and must be a non-empty string';
    }
  }
  if ('year' in data && typeof data.year !== 'number') {
    return 'year must be a number';
  }
  return null;
}

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, `http://${req.headers.host}`);
  const method = req.method;

  // Matches /api/students or /api/students/:id
  const match = pathname.match(/^\/api\/students(?:\/([^/]+))?\/?$/);

  if (!match) {
    return sendJson(res, 404, { error: 'Route not found' });
  }

  const idParam = match[1];

  try {
    // ----- /api/students -----
    if (idParam === undefined) {
      if (method === 'GET') {
        return sendJson(res, 200, students);
      }

      if (method === 'POST') {
        const data = await readJsonBody(req);
        const error = validate(data, true);
        if (error) return sendJson(res, 400, { error });

        const student = {
          id: nextId++,
          name: data.name.trim(),
          course: data.course.trim(),
          year: data.year,
        };
        students.push(student);
        return sendJson(res, 201, student);
      }

      return sendJson(res, 405, { error: 'Method not allowed' });
    }

    // ----- /api/students/:id -----
    const id = Number(idParam);
    const index = Number.isInteger(id) ? students.findIndex((s) => s.id === id) : -1;

    if (method === 'GET') {
      if (index === -1) return sendJson(res, 404, { error: 'Student not found' });
      return sendJson(res, 200, students[index]);
    }

    if (method === 'PUT') {
      if (index === -1) return sendJson(res, 404, { error: 'Student not found' });
      const data = await readJsonBody(req);
      const error = validate(data, false);
      if (error) return sendJson(res, 400, { error });

      // Update only the fields that were sent; the id never changes
      const current = students[index];
      students[index] = {
        ...current,
        ...(data.name !== undefined && { name: data.name.trim() }),
        ...(data.course !== undefined && { course: data.course.trim() }),
        ...(data.year !== undefined && { year: data.year }),
      };
      return sendJson(res, 200, students[index]);
    }

    if (method === 'DELETE') {
      if (index === -1) return sendJson(res, 404, { error: 'Student not found' });
      const [removed] = students.splice(index, 1);
      return sendJson(res, 200, { message: 'Student deleted', student: removed });
    }

    return sendJson(res, 405, { error: 'Method not allowed' });
  } catch (err) {
    if (err.message === 'Invalid JSON') {
      return sendJson(res, 400, { error: 'Invalid JSON in request body' });
    }
    return sendJson(res, 500, { error: 'Internal server error' });
  }
});

server.listen(PORT, () => {
  console.log(`API is running at http://localhost:${PORT}/api/students`);
});
