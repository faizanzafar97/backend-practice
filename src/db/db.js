const mongoose = require('mongoose');

async function connectDB() {
  await mongoose.connect('mongodb+srv://yt:<db_password>@yt-complete-backend.88ikc9j.mongodb.net/halley');
}