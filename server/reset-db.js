// Script to reset MongoDB collections and drop bad indexes
// Run this once to fix the E11000 duplicate key error

const mongoose = require('mongoose');

async function resetDatabase() {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/guider';
    console.log('Connecting to:', mongoUri);

    await mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true });

    const db = mongoose.connection.db;
    console.log('Connected to database:', db.name);

    // Drop bad index from users collection if it exists
    try {
      const collection = db.collection('users');
      const indexes = await collection.getIndexes();
      console.log('Existing indexes on users:', Object.keys(indexes));

      if (indexes.userName_1) {
        await collection.dropIndex('userName_1');
        console.log('✓ Dropped bad userName_1 index');
      }
    } catch (err) {
      console.log('No userName_1 index found (OK)');
    }

    // Drop the entire users collection (and its remaining indexes)
    try {
      await db.collection('users').drop();
      console.log('✓ Dropped users collection');
    } catch (err) {
      console.log('Users collection does not exist (first time run)');
    }

    // Drop other collections if needed
    try {
      await db.collection('jobs').drop();
      console.log('✓ Dropped jobs collection');
    } catch (err) {
      console.log('Jobs collection does not exist');
    }

    try {
      await db.collection('companies').drop();
      console.log('✓ Dropped companies collection');
    } catch (err) {
      console.log('Companies collection does not exist');
    }

    console.log('\n✓ Database reset complete! You can now register users.');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Error resetting database:', err.message);
    process.exit(1);
  }
}

resetDatabase();
