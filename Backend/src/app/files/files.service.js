const File = require('./files.model');

async function saveFile(data) {
  const file = new File(data);
  return await file.save();
}

async function getAllFiles() {
  return await File.find();
}

async function getFileById(id) {
  return await File.findById(id);
}

async function updateFile(id, data) {
  return await File.findByIdAndUpdate(id, data, { new: true });
}

async function deleteFile(id) {
  return await File.findByIdAndDelete(id);
}

module.exports = {
  saveFile,
  getAllFiles,
  getFileById,
  updateFile,
  deleteFile
};
