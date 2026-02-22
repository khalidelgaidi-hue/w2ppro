const mongoose = require('mongoose');
const service = require('./files.service');

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

async function upload(file) {
  if (!file) throw new Error("No file uploaded");

  const data = {
    filename: file.filename,
    originalName: file.originalname,
    size: file.size,
    mimeType: file.mimetype
  };

  return await service.saveFile(data);
}

async function create(data) {
  return await service.saveFile(data);
}

async function getAll() {
  return await service.getAllFiles();
}

async function getOne(id) {
  if (!isValidId(id)) throw new Error("Invalid ID");
  return await service.getFileById(id);
}

async function update(id, data) {
  if (!isValidId(id)) throw new Error("Invalid ID");
  return await service.updateFile(id, data);
}

async function remove(id) {
  if (!isValidId(id)) throw new Error("Invalid ID");
  return await service.deleteFile(id);
}

module.exports = {
  upload,
  create,
  getAll,
  getOne,
  update,
  remove
};
