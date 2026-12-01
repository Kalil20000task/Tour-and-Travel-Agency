/**
 * Minimal in-memory stand-in for a Mongoose model, used by the tests because no MongoDB server is needed.
 * Supports exactly the calls the controllers use: create, find().sort(), findById, findOne().select(),
 * findByIdAndUpdate ($inc and plain sets), findByIdAndDelete, countDocuments.
 */
const crypto = require("crypto");

function matches(doc, query) {
  return Object.entries(query || {}).every(([k, v]) => {
    if (k === "$or") return v.some((q) => matches(doc, q));
    if (v && typeof v === "object" && "$regex" in v) {
      return new RegExp(v.$regex, v.$options || "").test(String(doc[k] ?? ""));
    }
    return doc[k] === v;
  });
}

function makeModel(name, { defaults = {}, hidden = [] } = {}) {
  const store = new Map();
  const view = (doc, withHidden = false) => {
    if (!doc) return null;
    const copy = JSON.parse(JSON.stringify(doc));
    copy.createdAt = doc.createdAt; // keep Date objects
    copy.updatedAt = doc.updatedAt;
    if (!withHidden) for (const h of hidden) delete copy[h];
    copy.id = copy._id;
    return copy;
  };

  class Query {
    constructor(run) { this.run = run; this.sortSpec = null; this.withHidden = false; }
    sort(spec) { this.sortSpec = spec; return this; }
    select(spec) { if (String(spec).includes("+")) this.withHidden = true; return this; }
    then(resolve, reject) {
      try {
        let out = this.run();
        if (Array.isArray(out) && this.sortSpec) {
          const [[key, dir]] = Object.entries(this.sortSpec);
          out = [...out].sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0) * (dir < 0 ? -1 : 1));
        }
        out = Array.isArray(out) ? out.map((d) => view(d, this.withHidden)) : view(out, this.withHidden);
        resolve(out);
      } catch (e) { reject(e); }
    }
  }

  let tick = 0;
  return {
    modelName: name,
    _store: store,
    async create(data) {
      const _id = crypto.randomBytes(12).toString("hex");
      const now = new Date(Date.now() + tick++); // strictly increasing timestamps
      const doc = { ...JSON.parse(JSON.stringify(defaults)), ...data, _id, createdAt: now, updatedAt: now };
      for (const [k, v] of Object.entries(data)) if (v instanceof Date) doc[k] = v.toISOString();
      if (name === "User" && [...store.values()].some((d) => d.email === doc.email)) {
        const err = new Error("duplicate"); err.code = 11000; throw err;
      }
      store.set(_id, doc);
      return view(doc);
    },
    find(query) { return new Query(() => [...store.values()].filter((d) => matches(d, query))); },
    findById(id) { return new Query(() => store.get(String(id)) || null); },
    findOne(query) { return new Query(() => [...store.values()].find((d) => matches(d, query)) || null); },
    findByIdAndUpdate(id, update) {
      return new Query(() => {
        const doc = store.get(String(id));
        if (!doc) return null;
        for (const [k, v] of Object.entries(update)) {
          if (k === "$inc") for (const [f, n] of Object.entries(v)) doc[f] = (doc[f] || 0) + n;
          else doc[k] = v instanceof Date ? v.toISOString() : v;
        }
        doc.updatedAt = new Date();
        return doc;
      });
    },
    findByIdAndDelete(id) {
      return new Query(() => { const d = store.get(String(id)) || null; store.delete(String(id)); return d; });
    },
    async countDocuments(query) { return [...store.values()].filter((d) => matches(d, query)).length; },
  };
}

module.exports = { makeModel };
