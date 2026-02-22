const statusService = require('./status.service');

async function get(req, res) {
  try {
    const status = await statusService.getStatus();
    res.json({ ok: true, data: status });
  } catch (err) {
    handleError(res, err);
  }
}

async function set(req, res) {
  try {
    const { key, value } = req.body;

    if (!key) {
      return res.status(400).json({ ok: false, error: 'Key is required' });
    }

    const updated = await statusService.setStatus(key, value);
    res.json({ ok: true, data: updated });
  } catch (err) {
    handleError(res, err);
  }
}

function handleError(res, err) {
  console.error(err);
  res.status(500).json({ ok: false, error: err.message });
}

module.exports = {
  get,
  set
};
