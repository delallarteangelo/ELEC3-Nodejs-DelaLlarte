
/*
 * Full Name: Angelo V. Dela Llarte
 * Section: IV-BSIT-A
 * Activity Code: N4: Basic HTTP Server
 * Date: November 29, 2026
 */

// Node.js server using the built-in http module
const http = require('http');

const PORT = 8000;

// TODO: replace these with your own details
const STUDENT_NAME = 'Angelo V. Dela Llarte';
const SECTION = 'IV-BSIT-A';

// function to generate HTML pages
function page(title, body) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
</head>
<body>
  <nav><a href="/">Home</a> | <a href="/about">About</a> | <a href="/contact">Contact</a></nav>
${body}
</body>
</html>`;
}
// define routes and their corresponding HTML content
const routes = {
  '/': page(
    'Home',
    `  <h1>Welcome to my Node.js server</h1>
  <p>Name: ${STUDENT_NAME}</p>
  <p>Section: ${SECTION}</p>`
  ),
  '/about': page(
    'About',
    `  <h1>About Me</h1>
  <p>I am ${STUDENT_NAME}, a student of ${SECTION}. I am learning Node.js and building web servers with the built-in http module.</p>`
  ),
  '/contact': page(
    'Contact',
    `  <h1>Contact</h1>
  <p>Email: delallarteangelo21@gmail.com</p>`
  ),
};
// create the HTTP server
const server = http.createServer((req, res) => {
  // Ignore any query string (e.g. /about?x=1)
  const { pathname } = new URL(req.url, `http://${req.headers.host}`);

  if (routes[pathname]) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(routes[pathname]);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(page('404 Not Found', '  <h1>404</h1>\n  <p>Page not found</p>'));
  }
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
