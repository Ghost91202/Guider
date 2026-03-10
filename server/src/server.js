const http = require('http');
const app = require('./app');
const connectDB = require('./config/db');
const schedulerService = require('../utils/schedulerService');

const DEFAULT_PORT = 5000;
const port = parseInt(process.env.PORT, 10) || DEFAULT_PORT;

// Suppress noisy punycode deprecation from third-party deps (non-fatal)
process.on('warning', (warning) => {
  if (warning && warning.name === 'DeprecationWarning' && warning.message && warning.message.includes('punycode')) {
    return;
  }
  console.warn(warning.name, warning.message);
});

async function start() {
  const connected = await connectDB();
  if (!connected) {
    console.error('DB connection failed or not configured. Exiting.');
    process.exit(1);
  }

  // Initialize scheduler after DB connection
  try {
    schedulerService.initialize();
    console.log('[Server] Scheduler initialized successfully');
  } catch (error) {
    console.error('[Server] Error initializing scheduler:', error.message);
  }

  const server = http.createServer(app);

  function listen(p) {
    server.listen(p, () => console.log(`Server running on port ${p}`));
  }

  server.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE') {
      console.warn(`Port ${port} is in use — trying ${port + 1} in 500ms...`);
      setTimeout(() => listen(port + 1), 500);
    } else {
      console.error('Server error:', err);
      process.exit(1);
    }
  });

  listen(port);
}

start();
