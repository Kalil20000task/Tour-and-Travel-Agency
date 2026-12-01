require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");
const { ensureAdmin, seedPackages } = require("./scripts/seed");

const PORT = process.env.PORT || 5000;

(async () => {
  await connectDB();
  await ensureAdmin();          // first start: creates the admin account from ADMIN_EMAIL / ADMIN_PASSWORD
  await seedPackages();         // first start: loads the tour packages if the collection is empty
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
})();
