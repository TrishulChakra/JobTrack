
const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },

    jobTitle: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
    },

    applicationDate: {
      type: Date,
      required: [true, 'Application date is required'],
    },

    status: {
      type: String,
      enum: ['Applied', 'Interview', 'Offered', 'Rejected'],
      default: 'Applied',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Application', applicationSchema);
