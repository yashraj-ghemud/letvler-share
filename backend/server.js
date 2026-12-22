const express = require('express');
const multer = require('multer');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const LIFETIME_MS = 2 * 60 * 1000;
const MAX_FILE_MB = Number(process.env.MAX_FILE_MB) || 50;

// Middleware
app.use(cors());
app.use(express.json());

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Codes live in memory, so files left over from an earlier run can never be downloaded. Remove them.
for (const name of fs.readdirSync(uploadsDir)) {
  if (/^\d+-\d+(-|$)/.test(name)) fs.unlinkSync(path.join(uploadsDir, name));
}

// In-memory storage for file mappings
const fileMap = {};

// Configure multer for file storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix);
  }
});

const upload = multer({ storage, limits: { fileSize: MAX_FILE_MB * 1024 * 1024, files: 1 } }).single('file');

// Pick a random code (00-99) that nobody is using right now. Returns null when all are taken.
function generateCode() {
  const free = Array.from({ length: 100 }, (_, i) => String(i).padStart(2, '0')).filter((code) => !fileMap[code]);
  return free.length ? free[Math.floor(Math.random() * free.length)] : null;
}

// Clean up file and memory
function cleanupFile(code, filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.error(`Error deleting file ${filePath}:`, err);
    } else {
      console.log(`Deleted file: ${filePath}`);
    }
  });
  delete fileMap[code];
  console.log(`Removed code ${code} from memory`);
}

const EXPIRED_PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Code expired</title>
  <style>
    body { background: #0a0a0a; color: #00ff00; font-family: 'Courier New', monospace; display: grid; place-items: center; height: 100vh; margin: 0; text-align: center; }
  </style>
</head>
<body><h1>Code Expired or Invalid</h1></body>
</html>`;

// Upload endpoint
app.post('/upload', (req, res) => {
  upload(req, res, (err) => {
    if (err) {
      const tooBig = err.code === 'LIMIT_FILE_SIZE';
      return res.status(tooBig ? 413 : 400).json({ error: tooBig ? `Files can be up to ${MAX_FILE_MB} MB` : 'Upload failed' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const code = generateCode();
    if (!code) {
      fs.unlink(req.file.path, () => {});
      return res.status(503).json({ error: 'All 100 codes are in use. Try again in a minute.' });
    }

    const originalName = req.file.originalname;
    fileMap[code] = { path: req.file.path, originalName, uploadedAt: Date.now() };
    setTimeout(() => cleanupFile(code, req.file.path), LIFETIME_MS);

    res.json({ code, originalName, expiresAt: Date.now() + LIFETIME_MS });
  });
});

// Health check. It reports how many codes are live, never which ones.
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', activeCodes: Object.keys(fileMap).length });
});

// Download endpoint via code
app.get('/:code', (req, res) => {
  const fileInfo = /^\d\d$/.test(req.params.code) ? fileMap[req.params.code] : null;
  if (!fileInfo || !fs.existsSync(fileInfo.path)) {
    return res.status(404).send(EXPIRED_PAGE);
  }

  res.download(fileInfo.path, fileInfo.originalName, (err) => {
    if (err && !res.headersSent) {
      res.status(500).json({ error: 'Download failed' });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
