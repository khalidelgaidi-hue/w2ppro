const mongoose = require('mongoose');
const userService = require('./users.service');

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// GET all users
async function getAll(req, res) {
  try {
    const users = await userService.getAllUsers();

    // Ta bort lösenord från alla användare
    const sanitized = users.map(u => {
      const { password: _, ...data } = u.toObject();
      return data;
    });

    res.json({ ok: true, data: sanitized });
  } catch (err) {
    handleError(res, err);
  }
}

// GET one user
async function getOne(req, res) {
  try {
    const id = req.params.id;

    if (!isValidId(id)) {
      return res.status(400).json({ ok: false, error: 'Invalid ID' });
    }

    const user = await userService.getUserById(id);

    if (!user) {
      return res.status(404).json({ ok: false, error: 'User not found' });
    }

    const { password: _, ...userData } = user.toObject();
    res.json({ ok: true, data: userData });
  } catch (err) {
    handleError(res, err);
  }
}

// CREATE user
async function create(req, res) {
  try {
    const user = await userService.createUser(req.body);

    const { password: _, ...userData } = user.toObject();
    res.status(201).json({ ok: true, data: userData });
  } catch (err) {
    handleError(res, err);
  }
}

// UPDATE user
async function update(req, res) {
  try {
    const id = req.params.id;

    if (!isValidId(id)) {
      return res.status(400).json({ ok: false, error: 'Invalid ID' });
    }

    const user = await userService.updateUser(id, req.body);

    if (!user) {
      return res.status(404).json({ ok: false, error: 'User not found' });
    }

    const { password: _, ...userData } = user.toObject();
    res.json({ ok: true, data: userData });
  } catch (err) {
    handleError(res, err);
  }
}

// DELETE user (soft delete)
async function remove(req, res) {
  try {
    const id = req.params.id;

    if (!isValidId(id)) {
      return res.status(400).json({ ok: false, error: 'Invalid ID' });
    }

    const deleted = await userService.deleteUser(id);

    if (!deleted) {
      return res.status(404).json({ ok: false, error: 'User not found' });
    }

    res.json({ ok: true });
  } catch (err) {
    handleError(res, err);
  }
}

// LOGIN
async function login(req, res) {
  try {
    const { email, password } = req.body;

    const user = await userService.loginUser(email, password);

    if (!user) {
      return res.status(401).json({ ok: false, error: 'Fel e‑post eller lösenord' });
    }

    const { password: _, ...userData } = user.toObject();
    res.json({ ok: true, user: userData });
  } catch (err) {
    handleError(res, err);
  }
}

// REQUEST PASSWORD RESET
async function requestPasswordReset(req, res) {
  try {
    const { email } = req.body;

    const user = await userService.getUserByEmail(email);

    if (!user) {
      return res.status(404).json({ ok: false, error: 'User not found' });
    }

    const token = await userService.generateResetToken(user._id);

    res.json({ ok: true, resetToken: token });
  } catch (err) {
    handleError(res, err);
  }
}

// RESET PASSWORD
async function resetPassword(req, res) {
  try {
    const { token, newPassword } = req.body;

    const user = await userService.findByResetToken(token);

    if (!user) {
      return res.status(400).json({ ok: false, error: 'Invalid or expired token' });
    }

    await userService.setNewPassword(user._id, newPassword);

    res.json({ ok: true, message: 'Password updated' });
  } catch (err) {
    handleError(res, err);
  }
}

function handleError(res, err) {
  console.error(err);
  res.status(500).json({ ok: false, error: err.message });
}

module.exports = {
  getAll,
  getOne,
  create,
  update,
  remove,
  login,
  requestPasswordReset,
  resetPassword
};
