// models/doctorModel.js
const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  name: String,
  specialization: String,
  experience: Number,
  rating: Number,
  location: String,
  image: String,
});

module.exports = mongoose.model('Doctor', doctorSchema);
