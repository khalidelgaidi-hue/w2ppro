const mongoose = require('mongoose');
const Equipment = require('./equipment.model');

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

async function create(data) {
  return await Equipment.create(data);
}

async function getAll(owner) {
  return await Equipment.find({ owner });
}

async function getOne(id) {
  if (!isValidId(id)) throw new Error("Invalid ID");
  return await Equipment.findById(id);
}

async function update(id, data) {
  if (!isValidId(id)) throw new Error("Invalid ID");
  return await Equipment.findByIdAndUpdate(id, data, { new: true });
}

async function remove(id) {
  if (!isValidId(id)) throw new Error("Invalid ID");
  return await Equipment.findByIdAndDelete(id);
}

module.exports = {
  create,
  getAll,
  getOne,
  update,
  remove
};
