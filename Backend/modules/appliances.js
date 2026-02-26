const fs = require("fs");
const path = require("path");
const {
  validateSchema,
  repair,
  safeReadJSON
} = require("../src/utils/cleanAppliances");

const filePath = path.join(__dirname, "../src/data/appliances.json");

function atomicWrite(list) {
  const tempPath = filePath + ".tmp";
  fs.writeFileSync(tempPath, JSON.stringify(list, null, 2), "utf8");
  fs.renameSync(tempPath, filePath);
}

function getAppliances() {
  return safeReadJSON(filePath);
}

function addAppliance(appliance) {
  const fixed = repair(appliance);

  if (!fixed) {
    return { error: true, message: "Ogiltig appliance-data" };
  }

  const list = safeReadJSON(filePath);
  const newItem = { id: Date.now(), ...fixed };

  list.push(newItem);
  atomicWrite(list);

  return newItem;
}

function saveAppliances(list) {
  atomicWrite(list);
  return true;
}

function deleteAppliance(id) {
  const list = safeReadJSON(filePath);
  const filtered = list.filter(a => a.id !== id);

  if (filtered.length === list.length) {
    return { error: true, message: "Ingen appliance med detta ID" };
  }

  atomicWrite(filtered);
  return { success: true };
}

module.exports = {
  getAppliances,
  addAppliance,
  saveAppliances,
  deleteAppliance
};
