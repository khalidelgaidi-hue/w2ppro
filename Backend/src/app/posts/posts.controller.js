const mongoose = require('mongoose');
const postService = require('./posts.service');

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

async function getAll(req, res) {
  try {
    const posts = await postService.getAllPosts();
    res.json({ ok: true, data: posts });
  } catch (err) {
    handleError(res, err);
  }
}

async function getOne(req, res) {
  try {
    const id = req.params.id;

    if (!isValidId(id)) {
      return res.status(400).json({ ok: false, error: 'Invalid ID' });
    }

    const post = await postService.getPostById(id);

    if (!post) {
      return res.status(404).json({ ok: false, error: 'Post not found' });
    }

    res.json({ ok: true, data: post });
  } catch (err) {
    handleError(res, err);
  }
}

async function create(req, res) {
  try {
    const post = await postService.createPost(req.body);
    res.status(201).json({ ok: true, data: post });
  } catch (err) {
    handleError(res, err);
  }
}

async function update(req, res) {
  try {
    const id = req.params.id;

    if (!isValidId(id)) {
      return res.status(400).json({ ok: false, error: 'Invalid ID' });
    }

    const updated = await postService.updatePost(id, req.body);

    if (!updated) {
      return res.status(404).json({ ok: false, error: 'Post not found' });
    }

    res.json({ ok: true, data: updated });
  } catch (err) {
    handleError(res, err);
  }
}

async function remove(req, res) {
  try {
    const id = req.params.id;

    if (!isValidId(id)) {
      return res.status(400).json({ ok: false, error: 'Invalid ID' });
    }

    const deleted = await postService.deletePost(id);

    if (!deleted) {
      return res.status(404).json({ ok: false, error: 'Post not found' });
    }

    res.json({ ok: true });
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
  remove
};
