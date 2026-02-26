const appliancesService = require("./appliances.service");

async function getAppliances(req, res) {
  try {
    const appliances = await appliancesService.getAppliances();
    res.json(appliances);
  } catch (err) {
    res.status(500).json({ error: "Kunde inte hämta apparater" });
  }
}

async function createAppliance(req, res) {
  try {
    const appliance = await appliancesService.addAppliance(req.body);
    res.json(appliance);
  } catch (err) {
    res.status(500).json({ error: "Kunde inte skapa apparat" });
  }
}

async function updateAppliance(req, res) {
  try {
    const id = Number(req.params.id);
    const updated = await appliancesService.updateAppliance(id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function deleteAppliance(req, res) {
  try {
    const id = Number(req.params.id);
    const result = await appliancesService.deleteAppliance(id);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Kunde inte ta bort apparat" });
  }
}

module.exports = {
  getAppliances,
  createAppliance,
  updateAppliance,
  deleteAppliance
};
