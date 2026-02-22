const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true, 
      trim: true 
    },

    email: { 
      type: String, 
      required: true, 
      unique: true, 
      lowercase: true, 
      trim: true 
    },

    password: { 
      type: String, 
      required: true, 
      minlength: 6 
    },

    role: { 
      type: String, 
      enum: ['user', 'admin'], 
      default: 'user' 
    },

    resetPasswordToken: { type: String },
    resetPasswordExpires: { type: Date },

    isDeleted: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

// Endast dessa index behövs
UserSchema.index({ role: 1 });
UserSchema.index({ createdAt: -1 });

module.exports = mongoose.model('User', UserSchema);
