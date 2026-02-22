const express = require('express');
const controller = require('./files.controller');
const upload = require('../../core/upload');

const router = express.Router();

router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const result = await controller.upload(req.file);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const files = await controller.getAll();
    res.json(files);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
