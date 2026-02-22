const service = require('./equipment.service');

// Skapa ny enhet
async function create(req, res) {
  try {
    const equipment = await service.create(req.body);
    res.json({ ok: true, data: equipment });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}

// Hämta alla enheter för en användare
async function getAll(req, res) {
  try {
    const equipments = await service.getAll(req.query.owner);
    res.json({ ok: true, data: equipments });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}

// Hämta en enhet
async function getOne(req, res) {
  try {
    const equipment = await service.getOne(req.params.id);
    res.json({ ok: true, data: equipment });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}

// Uppdatera en enhet
async function update(req, res) {
  try {
    const equipment = await service.update(req.params.id, req.body);
    res.json({ ok: true, data: equipment });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}

// Ta bort en enhet
async function remove(req, res) {
  try {
    await service.remove(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}

module.exports = { create, getAll, getOne, update, remove };
