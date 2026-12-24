const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, default: '', trim: true },
    password: { type: String, required: true },
    onboardingCompleted: { type: Boolean, default: false },
    onboardingData: {
      websiteName: { type: String, default: '' },
      subdomain: { type: String, default: '' },
      completedAt: { type: Date, default: null },
    },
    resetPasswordToken: { type: String, default: null },
    resetPasswordExpires: { type: Date, default: null },
  },
  { timestamps: true }
);

userSchema.methods.toSafeObject = function () {
  return {
    id: this._id.toString(),
    _id: this._id.toString(),
    fullName: this.fullName,
    name: this.fullName,
    email: this.email,
    phone: this.phone,
    onboardingCompleted: this.onboardingCompleted,
    onboardingData: this.onboardingData,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

module.exports = mongoose.model('User', userSchema);
