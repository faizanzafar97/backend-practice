const fs = require('node:fs');
const path = require('node:path');

const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  process.loadEnvFile(envPath);
}

const app = require('./src/app');
const connectDB = require('./src/db/db');

async function startServer() {
  try {
    await connectDB();
    app.listen(3000, () => {
      console.log('Server is running on port 3000');
    });
  } catch (error) {
    if (error.code === 8000 || error.code === 18) {
      console.error('MongoDB authentication failed. Check the database username and password in .env.');
    } else {
      console.error('Startup failed. Check MONGODB_URI in .env and your MongoDB connection settings.');
    }
    process.exit(1);
  }
}

startServer();
