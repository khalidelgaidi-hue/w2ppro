const mongoose = require('mongoose');

const StatusSchema = new mongoose.Schema(
  {
    key: { 
      type: String, 
      required: true, 
      trim: true,
      unique: true   // Detta skapar redan ett index
    },

    value: { 
      type: String, 
      required: true, 
      trim: true 
    },

    isDeleted: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

// Endast dessa index behövs
StatusSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Status', StatusSchema);
