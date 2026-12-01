const Package = require("../models/Package");
const { pick, isId, HttpError, asyncHandler } = require("../utils/validate");

const FIELDS = ["title", "destination", "duration", "durationDays", "category", "price", "originalPrice", "maxGroup",
  "rating", "reviews", "image", "images", "description", "features", "highlights", "itinerary", "inclusions",
  "exclusions", "status"];

const slugify = (s) => String(s).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function clean(body, { partial }) {
  const p = pick(body, FIELDS);
  if (!partial || p.title !== undefined) if (!p.title || !String(p.title).trim()) throw new HttpError(400, "Title is required");
  if (!partial || p.destination !== undefined) if (!p.destination || !String(p.destination).trim()) throw new HttpError(400, "Destination is required");
  if (!partial || p.duration !== undefined) if (!p.duration || !String(p.duration).trim()) throw new HttpError(400, "Duration is required");
  if (!partial || p.price !== undefined) if (!(Number(p.price) >= 0) || p.price === "" || p.price === null) throw new HttpError(400, "Price must be a positive number");
  if (p.status !== undefined && !["active", "inactive"].includes(p.status)) throw new HttpError(400, "Invalid status");
  if (p.duration && p.durationDays === undefined) p.durationDays = parseInt(p.duration, 10) || undefined;
  if (p.image && p.images === undefined) p.images = [p.image];
  return p;
}

async function findByIdOrSlug(key) {
  if (isId(key)) return Package.findById(key);
  return Package.findOne({ slug: String(key).toLowerCase() });
}

// GET /api/packages   public: active packages only.  ?all=1 for staff (handled in route)
exports.getPackages = asyncHandler(async (req, res) => {
  const query = req.user ? {} : { status: "active" };
  const packages = await Package.find(query).sort({ createdAt: 1 });
  res.json({ success: true, data: packages });
});

// GET /api/packages/:idOrSlug   public
exports.getPackage = asyncHandler(async (req, res) => {
  const pkg = await findByIdOrSlug(req.params.id);
  if (!pkg || (pkg.status !== "active" && !req.user)) throw new HttpError(404, "Package not found");
  res.json({ success: true, data: pkg });
});

// POST /api/packages   (staff)
exports.addPackage = asyncHandler(async (req, res) => {
  const data = clean(req.body, { partial: false });
  let slug = slugify(data.title);
  if (await Package.findOne({ slug })) slug = `${slug}-${Date.now().toString(36)}`;
  const pkg = await Package.create({ ...data, slug });
  res.status(201).json({ success: true, data: pkg });
});

// PUT /api/packages/:id   (staff)
exports.updatePackage = asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(400, "Invalid id");
  const data = clean(req.body, { partial: true });
  const pkg = await Package.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
  if (!pkg) throw new HttpError(404, "Package not found");
  res.json({ success: true, data: pkg });
});

// DELETE /api/packages/:id   (admin)
exports.deletePackage = asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) throw new HttpError(400, "Invalid id");
  const pkg = await Package.findByIdAndDelete(req.params.id);
  if (!pkg) throw new HttpError(404, "Package not found");
  res.json({ success: true, message: "Package deleted" });
});

exports.slugify = slugify;
