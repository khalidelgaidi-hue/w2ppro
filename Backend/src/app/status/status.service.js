const Status = require('./status.model');

async function getStatus() {
  return await Status.find({ isDeleted: false }).sort({ key: 1 });
}

async function setStatus(key, value) {
  return await Status.findOneAndUpdate(
    { key, isDeleted: false },
    { value },
    { upsert: true, new: true, runValidators: true }
  );
}

async function deleteStatus(key) {
  return await Status.findOneAndUpdate(
    { key, isDeleted: false },
    { isDeleted: true },
    { new: true }
  );
}

module.exports = {
  getStatus,
  setStatus,
  deleteStatus
};
