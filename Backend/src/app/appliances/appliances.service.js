const appliancesModule = require("../../../modules/appliances");

async function getAppliances() {
  return await appliancesModule.getAppliances();
}

async function addAppliance(data) {
  return await appliancesModule.addAppliance(data);
}

async function updateAppliance(id, data) {
  const appliances = await appliancesModule.getAppliances();
  const index = appliances.findIndex(a => a.id === id);

  if (index === -1) {
    throw new Error("Appliance not found");
  }

  appliances[index] = { ...appliances[index], ...data };

  await appliancesModule.saveAppliances(appliances);

  return appliances[index];
}

async function deleteAppliance(id) {
  return await appliancesModule.deleteAppliance(id);
}

module.exports = {
  getAppliances,
  addAppliance,
  updateAppliance,
  deleteAppliance
};
