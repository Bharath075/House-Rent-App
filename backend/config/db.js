const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/househunt';
    const conn = await mongoose.connect(mongoUri);
    console.log(`✅ MongoDB connected successfully: ${conn.connection.host}/${conn.connection.name}`);
  } catch (err) {
    console.error(`❌ MongoDB connection error: ${err.message}`);
    // If running in dev mode and first attempt fails, inform how to run or continue
    if (process.env.NODE_ENV !== 'production') {
      console.warn('⚠️ Please ensure MongoDB is running locally on port 27017 or update MONGO_URI in .env');
    }
  }
};

module.exports = connectDB;

