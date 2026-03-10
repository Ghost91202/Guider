const mongoose = require('mongoose');

async function connectDB(uri) {
  // Prefer explicit URI; otherwise try environment, then local default.
  let mongoUri = uri || process.env.MONGODB_URI;
  if (!mongoUri) {
    mongoUri = 'mongodb://127.0.0.1:27017/guider';
    console.warn('No MONGODB_URI provided; falling back to local MongoDB at', mongoUri);
  }

  try {
    await mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('MongoDB connected');

    // legacy index cleanup: drop any leftover userName_1 index from old schema
    try {
      const db = mongoose.connection.db;
      const indexes = await db.collection('users').indexes();
      const hasLegacy = indexes.some(idx => idx.name === 'userName_1');
      if (hasLegacy) {
        await db.collection('users').dropIndex('userName_1');
        console.log('✓ Dropped legacy userName_1 index');
      }
    } catch (e) {
      // ignore if collection doesn't exist yet or index already removed
    }

    return true;
  } catch (err) {
    console.error('MongoDB connection error:', err.message || err);
    return false;
  }
}

module.exports = connectDB;
