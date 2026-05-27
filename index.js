const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;
const baseDir = __dirname;

const routes = {
  '/': { file: 'index.html', type: 'text/html; charset=utf-8' },
  '/about': { file: 'about.html', type: 'text/html; charset=utf-8' },
  '/contact-me': { file: 'contact-me.html', type: 'text/html; charset=utf-8' },
  '/styles.css': { file: 'styles.css', type: 'text/css; charset=utf-8' }
};

function sendFile(res, fileName, contentType, statusCode = 200) {
  const filePath = path.join(baseDir, fileName);

  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Server error');
      return;
    }

    res.writeHead(statusCode, { 'Content-Type': contentType });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const urlPath = new URL(req.url, `http://${req.headers.host}`).pathname;

  if (routes[urlPath]) {
    sendFile(res, routes[urlPath].file, routes[urlPath].type);
    return;
  }

  if (urlPath === '/404.html') {
    sendFile(res, '404.html', 'text/html; charset=utf-8', 404);
    return;
  }

  sendFile(res, '404.html', 'text/html; charset=utf-8', 404);
});

server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});


//https://github.com/AyushDiyundi/Portfolio.git