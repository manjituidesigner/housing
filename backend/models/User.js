// User model
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  phone: String,
  role: { type: String, enum: ['owner', 'tenant'] },
});

module.exports = mongoose.model('User', userSchema);