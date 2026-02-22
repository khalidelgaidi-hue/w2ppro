const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema(
  {
    title: { 
      type: String, 
      required: true, 
      trim: true 
    },

    body: { 
      type: String, 
      required: true, 
      trim: true 
    },

    isDeleted: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true } // createdAt + updatedAt
);

// Index för snabbare sökning
PostSchema.index({ createdAt: -1 });
PostSchema.index({ title: 1 });

module.exports = mongoose.model('Post', PostSchema);
