const Post = require('./posts.model');

async function getAllPosts() {
  return await Post.find({ isDeleted: false }).sort({ createdAt: -1 });
}

async function getPostById(id) {
  return await Post.findOne({ _id: id, isDeleted: false });
}

async function createPost(data) {
  const post = new Post(data);
  return await post.save();
}

async function updatePost(id, data) {
  return await Post.findOneAndUpdate(
    { _id: id, isDeleted: false },
    data,
    { new: true, runValidators: true }
  );
}

async function deletePost(id) {
  return await Post.findOneAndUpdate(
    { _id: id, isDeleted: false },
    { isDeleted: true },
    { new: true }
  );
}

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
};
