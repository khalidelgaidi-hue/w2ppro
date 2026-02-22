const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema(
  {
    customerName: { 
      type: String, 
      required: true,
      trim: true 
    },

    items: [
      {
        productId: { 
          type: mongoose.Schema.Types.ObjectId, 
          ref: 'Product', 
          required: true,
          validate: {
            validator: async function (value) {
              const Product = mongoose.model('Product');
              return await Product.exists({ _id: value });
            },
            message: 'Product does not exist'
          }
        },
        quantity: { 
          type: Number, 
          required: true, 
          min: 1 
        }
      }
    ],

    total: { 
      type: Number, 
      required: true,
      min: 0 
    },

    status: {
      type: String,
      enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
      default: 'pending'
    },

    isDeleted: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

/* -----------------------------------------
   AUTOMATISK TOTALBERÄKNING
----------------------------------------- */
OrderSchema.pre('save', async function (next) {
  const order = this;

  const Product = mongoose.model('Product');
  const products = await Product.find({
    _id: { $in: order.items.map(i => i.productId) }
  });

  order.total = order.items.reduce((sum, item) => {
    const product = products.find(p => p._id.equals(item.productId));
    return sum + (product.price * item.quantity);
  }, 0);

  next();
});

/* -----------------------------------------
   INDEXERING
----------------------------------------- */
OrderSchema.index({ status: 1 });
OrderSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Order', OrderSchema);
