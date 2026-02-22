const mongoose = require('mongoose');
const config = require('./config');

async function connectDatabase() {
  try {
    console.log('🔌 Connecting to database...');

    await mongoose.connect(config.db.URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('✅ Database connected');
  } catch (err) {
    console.error('❌ Database connection failed:', err.message);
    process.exit(1);
  }
}

// Debug events
mongoose.connection.on('connected', () => {
  console.log('📡 Mongoose connected');
});

mongoose.connection.on('error', (err) => {
  console.error('⚠️ Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('🔌 Mongoose disconnected');
});

module.exports = connectDatabase;
