const mongoose = require('mongoose');

const EquipmentSchema = new mongoose.Schema({
  type: { 
    type: String, 
    enum: ['solcell', 'vindsnurra'], 
    required: true,
    lowercase: true
  },

  name: { 
    type: String, 
    required: true,
    trim: true
  },

  capacity: { 
    type: Number, 
    required: true 
  }, // kW

  latitude: { 
    type: Number, 
    required: true,
    min: -90,
    max: 90
  },

  longitude: { 
    type: Number, 
    required: true,
    min: -180,
    max: 180
  },

  owner: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },

  status: { 
    type: String, 
    enum: ['aktiv', 'inaktiv'], 
    default: 'aktiv' 
  },

  // Soft delete
  isDeleted: { 
    type: Boolean, 
    default: false 
  }

}, { timestamps: true });

/* -----------------------------------------
   INDEXERING
----------------------------------------- */
EquipmentSchema.index({ owner: 1 });
EquipmentSchema.index({ status: 1 });

module.exports = mongoose.model('Equipment', EquipmentSchema);
