/**
 * Runs the real API with the in-memory models (no MongoDB needed) - used for browser tests and screenshots.
 *   node tests/demo-server.js     -> http://localhost:5000   (admin: admin@example.com / Admin-pass-123)
 * Data is lost when the process stops.
 */
process.env.JWT_SECRET = process.env.JWT_SECRET || "demo-secret";
process.env.ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@example.com";
process.env.ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Admin-pass-123";
process.env.ADMIN_NAME = process.env.ADMIN_NAME || "Kaleab Admin";

const { models } = require("./setup");
for (const [name, model] of Object.entries(models)) {
  const path = require.resolve(`../models/${name}`);
  require.cache[path] = { id: path, filename: path, loaded: true, exports: model };
}
const app = require("../app");
const { ensureAdmin, seedPackages } = require("../scripts/seed");

(async () => {
  await ensureAdmin();
  await seedPackages();
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`In-memory demo API on http://localhost:${port}`));
})();
