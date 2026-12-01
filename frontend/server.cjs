// server.cjs
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3001;
const BACKEND_URL = 'http://127.0.0.1:8001';
const DIST_DIR = path.join(__dirname, 'dist');

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
  // Proxy API requests
  if (req.url.startsWith('/api')) {
    const targetUrl = new URL(req.url, BACKEND_URL);
    const rawIp = String(req.socket?.remoteAddress || '').replace(/^::ffff:/, '');
    const fwdHeaders = { ...req.headers };
    if (rawIp) {
      fwdHeaders['x-real-ip'] = fwdHeaders['x-real-ip'] || rawIp;
      fwdHeaders['x-forwarded-for'] = fwdHeaders['x-forwarded-for']
        ? `${fwdHeaders['x-forwarded-for']}, ${rawIp}`
        : rawIp;
    }
    const proxyReq = http.request(targetUrl, {
      method: req.method,
      headers: fwdHeaders,
    }, (proxyRes) => {
      res.writeHead(proxyRes.statusCode, proxyRes.headers);
      proxyRes.pipe(res);
    });

    proxyReq.on('error', (err) => {
      console.error('Proxy error:', err);
      res.writeHead(502, { 'Content-Type': 'text/plain' });
      res.end('Bad Gateway');
    });

    req.pipe(proxyReq);
    return;
  }

  // Serve static files
  let filePath = path.join(DIST_DIR, req.url.split('?')[0]);
  
  // If request doesn't have an extension (SPA route), fallback to index.html
  const ext = path.extname(filePath);
  if (!ext) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Do NOT serve index.html for missing script/style/font assets
      if (req.url.startsWith('/assets/') || ['.js', '.mjs', '.css', '.map', '.png', '.jpg', '.jpeg', '.svg', '.woff', '.woff2'].includes(ext)) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Asset Not Found');
        return;
      }
      // Fallback for SPA routing
      filePath = path.join(DIST_DIR, 'index.html');
    }

    const contentType = MIME_TYPES[path.extname(filePath)] || 'application/octet-stream';
    const isAppShell = path.basename(filePath).toLowerCase() === 'index.html';
    const cacheControl = isAppShell
      ? 'no-store, no-cache, must-revalidate, proxy-revalidate'
      : 'public, max-age=31536000, immutable';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
      'X-XSS-Protection': '1; mode=block',
      ...(isAppShell
        ? {
            Pragma: 'no-cache',
            Expires: '0',
          }
        : {}),
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`Production frontend server running at http://localhost:${PORT}`);
  console.log(`Proxying /api to ${BACKEND_URL}`);
});
