// Server bootstrap.
const app = require('./app');
const connectDB = require('./config/db');
const env = require('./config/env');

async function startServer() {
  await connectDB();
  app.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`Server running on http://localhost:${env.port}`);
  });
}

startServer().catch((error) => {
  // eslint-disable-next-line no-console
  console.error('Cannot start server:', error);
  process.exit(1);
});
