const mongoose = require('mongoose');

async function connectDB() {
  await mongoose.connect('mongodb+srv://yt:pym4FHsCfQIwAwi5@yt-complete-backend.88ikc9j.mongodb.net/halley');

  console.log('MongoDB connected');
}

module.exports = connectDB;