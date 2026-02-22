const path = require('path');
const fs = require('fs');
const multer = require('multer');
const config = require('./config');

// Se till att upload-mappen finns
if (!fs.existsSync(config.storage.PATH)) {
  fs.mkdirSync(config.storage.PATH, { recursive: true });
}

// Filtypskontroll (kan anpassas)
const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];

function fileFilter(req, file, cb) {
  if (!allowedTypes.includes(file.mimetype)) {
    return cb(new Error('File type not allowed'), false);
  }
  cb(null, true);
}

// Disk storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, config.storage.PATH);
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, unique + ext);
  }
});

// Multer config
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10 MB
  }
});

module.exports = upload;
