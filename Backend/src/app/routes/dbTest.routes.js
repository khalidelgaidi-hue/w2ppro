const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const state = mongoose.connection.readyState;

    const status =
      state === 1
        ? 'connected'
        : state === 2
        ? 'connecting'
        : state === 0
        ? 'disconnected'
        : 'disconnecting';

    res.json({
      ok: true,
      status
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

module.exports = router;
