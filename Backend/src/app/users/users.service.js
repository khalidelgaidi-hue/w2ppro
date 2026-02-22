const User = require('./users.model');
const bcrypt = require('bcrypt');
const crypto = require('crypto');

// GET all users (excluding deleted)
async function getAllUsers() {
  return await User.find({ isDeleted: false }).sort({ createdAt: -1 });
}

// GET one user
async function getUserById(id) {
  return await User.findOne({ _id: id, isDeleted: false });
}

// GET user by email
async function getUserByEmail(email) {
  return await User.findOne({ email, isDeleted: false });
}

// CREATE user
async function createUser(data) {
  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = new User({
    name: data.name,
    email: data.email,
    password: hashedPassword,
    role: data.role || 'user'
  });

  return await user.save();
}

// UPDATE user
async function updateUser(id, data) {
  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  }

  return await User.findOneAndUpdate(
    { _id: id, isDeleted: false },
    data,
    { new: true, runValidators: true }
  );
}

// SOFT DELETE user
async function deleteUser(id) {
  return await User.findOneAndUpdate(
    { _id: id, isDeleted: false },
    { isDeleted: true },
    { new: true }
  );
}

// LOGIN user
async function loginUser(email, password) {
  const user = await User.findOne({ email, isDeleted: false });
  if (!user) return null;

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return null;

  return user;
}

// PASSWORD RESET: generate token
async function generateResetToken(userId) {
  const token = crypto.randomBytes(32).toString('hex');

  await User.findOneAndUpdate(
    { _id: userId, isDeleted: false },
    {
      resetPasswordToken: token,
      resetPasswordExpires: Date.now() + 3600000 // 1 hour
    }
  );

  return token;
}

// PASSWORD RESET: find user by token
async function findByResetToken(token) {
  return await User.findOne({
    resetPasswordToken: token,
    resetPasswordExpires: { $gt: Date.now() },
    isDeleted: false
  });
}

// PASSWORD RESET: set new password
async function setNewPassword(userId, newPassword) {
  const hashedPassword = await bcrypt.hash(newPassword, 10);

  return await User.findOneAndUpdate(
    { _id: userId, isDeleted: false },
    {
      password: hashedPassword,
      resetPasswordToken: undefined,
      resetPasswordExpires: undefined
    }
  );
}

module.exports = {
  getAllUsers,
  getUserById,
  getUserByEmail,
  createUser,
  updateUser,
  deleteUser,
  loginUser,
  generateResetToken,
  findByResetToken,
  setNewPassword
};
