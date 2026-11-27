const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    title: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true, // ഉദാഹരണത്തിന്: Income Certificate, Residence, etc.
    },
    status: {
      type: String,
      default: 'Pending', // Pending, Approved, Completed തുടങ്ങിയവ
    },
    filePath: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Document', documentSchema);