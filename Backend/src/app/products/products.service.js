const Product = require('./products.model');

async function getAllProducts() {
  return await Product.find({ isDeleted: false }).sort({ createdAt: -1 });
}

async function getProductById(id) {
  return await Product.findOne({ _id: id, isDeleted: false });
}

async function createProduct(data) {
  const product = new Product(data);
  return await product.save();
}

async function updateProduct(id, data) {
  return await Product.findOneAndUpdate(
    { _id: id, isDeleted: false },
    data,
    { new: true, runValidators: true }
  );
}

async function deleteProduct(id) {
  return await Product.findOneAndUpdate(
    { _id: id, isDeleted: false },
    { isDeleted: true },
    { new: true }
  );
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
