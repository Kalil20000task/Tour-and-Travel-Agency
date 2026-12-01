process.env.JWT_SECRET = "test-secret";
process.env.ADMIN_EMAIL = "admin@example.com";
process.env.ADMIN_PASSWORD = "Admin-pass-123";

// use the in-memory models from tests/setup.js instead of MongoDB
jest.mock("../models/User", () => require("./setup").models.User);
jest.mock("../models/Booking", () => require("./setup").models.Booking);
jest.mock("../models/Package", () => require("./setup").models.Package);
jest.mock("../models/Inquiry", () => require("./setup").models.Inquiry);
const db = require("./setup");
const request = require("supertest");
const app = require("../app");
const { ensureAdmin, seedPackages } = require("../scripts/seed");

const future = (days) => new Date(Date.now() + days * 864e5).toISOString().slice(0, 10);
let adminToken;
let staffToken;
let pkg;

async function login(email, password) {
  const r = await request(app).post("/api/auth/login").send({ email, password });
  return r;
}

beforeAll(async () => {
  db.reset();
  await ensureAdmin();
  await seedPackages();
  adminToken = (await login("admin@example.com", "Admin-pass-123")).body.token;
  await request(app).post("/api/users").set("Authorization", `Bearer ${adminToken}`)
    .send({ name: "Sara Staff", email: "staff@example.com", password: "Staff-pass-123", role: "staff" });
  staffToken = (await login("staff@example.com", "Staff-pass-123")).body.token;
  pkg = (await request(app).get("/api/packages")).body.data[0];
});

const auth = (t) => ({ Authorization: `Bearer ${t}` });

describe("authentication", () => {
  test("admin account is created from env on first start", async () => {
    expect(adminToken).toBeTruthy();
  });
  test("wrong password is rejected with a generic message", async () => {
    const r = await login("admin@example.com", "wrong-password");
    expect(r.status).toBe(401);
    expect(r.body.error).toBe("Invalid email or password");
  });
  test("unknown email gets the same message (no account enumeration)", async () => {
    const r = await login("nobody@example.com", "whatever-123");
    expect(r.status).toBe(401);
    expect(r.body.error).toBe("Invalid email or password");
  });
  test("password hash is never returned", async () => {
    const r = await request(app).get("/api/auth/me").set(auth(adminToken));
    expect(r.status).toBe(200);
    expect(r.body.user.email).toBe("admin@example.com");
    expect(r.body.user.password).toBeUndefined();
  });
  test("forged token is rejected", async () => {
    const jwt = require("jsonwebtoken");
    const forged = jwt.sign({ sub: "x", role: "admin" }, "not-the-secret");
    expect((await request(app).get("/api/auth/me").set(auth(forged))).status).toBe(401);
  });
  test("disabled users cannot sign in", async () => {
    const created = await request(app).post("/api/users").set(auth(adminToken))
      .send({ name: "Old", email: "old@example.com", password: "Old-pass-123" });
    await request(app).put(`/api/users/${created.body.data._id}`).set(auth(adminToken)).send({ status: "inactive" });
    expect((await login("old@example.com", "Old-pass-123")).status).toBe(401);
  });
});

describe("admin API is protected", () => {
  test.each([
    ["get", "/api/bookings"], ["get", "/api/inquiries"], ["get", "/api/users"], ["get", "/api/stats"],
    ["post", "/api/packages"], ["delete", "/api/bookings/0123456789abcdef01234567"],
  ])("%s %s without login -> 401", async (method, url) => {
    expect((await request(app)[method](url)).status).toBe(401);
  });
  test("staff cannot manage users or delete bookings", async () => {
    expect((await request(app).get("/api/users").set(auth(staffToken))).status).toBe(403);
    expect((await request(app).delete("/api/bookings/0123456789abcdef01234567").set(auth(staffToken))).status).toBe(403);
  });
});

describe("packages", () => {
  test("8 packages are seeded and public", async () => {
    const r = await request(app).get("/api/packages");
    expect(r.body.data).toHaveLength(8);
    expect(r.body.data[0].itinerary.length).toBeGreaterThan(2);
  });
  test("a package can be loaded by slug", async () => {
    const r = await request(app).get(`/api/packages/${pkg.slug}`);
    expect(r.status).toBe(200);
    expect(r.body.data.title).toBe(pkg.title);
  });
  test("inactive packages are hidden from the public but visible to staff", async () => {
    await request(app).put(`/api/packages/${pkg._id}`).set(auth(staffToken)).send({ status: "inactive" });
    expect((await request(app).get("/api/packages")).body.data).toHaveLength(7);
    expect((await request(app).get(`/api/packages/${pkg.slug}`)).status).toBe(404);
    expect((await request(app).get("/api/packages").set(auth(staffToken))).body.data).toHaveLength(8);
    await request(app).put(`/api/packages/${pkg._id}`).set(auth(staffToken)).send({ status: "active" });
  });
  test("creating a package validates required fields", async () => {
    const r = await request(app).post("/api/packages").set(auth(staffToken)).send({ title: "No price" });
    expect(r.status).toBe(400);
  });
  test("staff can create a package; the slug is generated", async () => {
    const r = await request(app).post("/api/packages").set(auth(staffToken))
      .send({ title: "Asmara City Walk", destination: "Asmara, Eritrea", duration: "1 Day", price: 80 });
    expect(r.status).toBe(201);
    expect(r.body.data.slug).toBe("asmara-city-walk");
    expect(r.body.data.durationDays).toBe(1);
  });
});

describe("public booking form", () => {
  const valid = () => ({ firstName: "Amina", lastName: "Tesfay", email: "amina@example.com", phone: "+39 333 1234567",
    travelers: 2, departureDate: future(30), returnDate: future(35), packageId: pkg._id, travelType: "Group" });

  test("valid booking is stored as pending with the price computed on the server", async () => {
    const r = await request(app).post("/api/bookings").send({ ...valid(), totalAmount: 1, status: "confirmed" });
    expect(r.status).toBe(201);
    const list = (await request(app).get("/api/bookings").set(auth(staffToken))).body.data;
    const b = list.find((x) => x._id === r.body.data._id);
    expect(b.status).toBe("pending");                      // client can't confirm its own booking
    expect(b.totalAmount).toBe(pkg.price * 2);             // client can't set the price
    expect(b.package).toBe(pkg.title);
    expect(b.customerName).toBe("Amina Tesfay");
  });
  test("the public response does not leak other data", async () => {
    const r = await request(app).post("/api/bookings").send(valid());
    expect(Object.keys(r.body.data).sort()).toEqual(["_id", "status"]);
  });
  test.each([
    [{ email: "not-an-email" }, "email"],
    [{ phone: "abc" }, "phone"],
    [{ firstName: "" }, "first name"],
    [{ travelers: 0 }, "travelers"],
    [{ departureDate: future(10), returnDate: future(5) }, "return date"],
    [{ departureDate: "2020-01-01", returnDate: "2020-01-05" }, "past"],
  ])("invalid input %o is rejected (%s)", async (patch, word) => {
    const r = await request(app).post("/api/bookings").send({ ...valid(), ...patch });
    expect(r.status).toBe(400);
    expect(r.body.error).toContain(word);
  });
  test("booking a package increases its booking counter", async () => {
    const before = (await request(app).get(`/api/packages/${pkg._id}`)).body.data.bookings;
    await request(app).post("/api/bookings").send(valid());
    expect((await request(app).get(`/api/packages/${pkg._id}`)).body.data.bookings).toBe(before + 1);
  });
});

describe("managing bookings", () => {
  let id;
  beforeAll(async () => {
    id = (await request(app).post("/api/bookings").send({ firstName: "Yonas", lastName: "Haile",
      email: "yonas@example.com", phone: "+291 7 123456", destination: "Massawa" })).body.data._id;
  });
  test("staff can confirm a booking and record payment", async () => {
    const r = await request(app).put(`/api/bookings/${id}`).set(auth(staffToken))
      .send({ status: "confirmed", paymentStatus: "deposit", totalAmount: 900 });
    expect(r.status).toBe(200);
    expect(r.body.data.status).toBe("confirmed");
  });
  test("invalid status values are rejected", async () => {
    expect((await request(app).put(`/api/bookings/${id}`).set(auth(staffToken)).send({ status: "free" })).status).toBe(400);
  });
  test("search finds bookings by name", async () => {
    const r = await request(app).get("/api/bookings?search=yonas").set(auth(staffToken));
    expect(r.body.data).toHaveLength(1);
  });
  test("search input is treated as text, not as a regular expression", async () => {
    const r = await request(app).get("/api/bookings?search=.*").set(auth(staffToken));
    expect(r.status).toBe(200);
    expect(r.body.data).toHaveLength(0);
  });
  test("invalid ids give 400, unknown ids 404", async () => {
    expect((await request(app).get("/api/bookings/abc").set(auth(staffToken))).status).toBe(400);
    expect((await request(app).get("/api/bookings/0123456789abcdef01234567").set(auth(staffToken))).status).toBe(404);
  });
  test("admin can delete a booking", async () => {
    expect((await request(app).delete(`/api/bookings/${id}`).set(auth(adminToken))).status).toBe(200);
    expect((await request(app).get(`/api/bookings/${id}`).set(auth(adminToken))).status).toBe(404);
  });
});

describe("contact form and inquiries", () => {
  test("contact form creates an inquiry; staff can resolve it", async () => {
    const r = await request(app).post("/api/inquiries")
      .send({ name: "Lia", email: "lia@example.com", subject: "Visa", message: "Do I need a visa for Uganda?" });
    expect(r.status).toBe(201);
    const list = (await request(app).get("/api/inquiries").set(auth(staffToken))).body.data;
    expect(list[0].status).toBe("open");
    const u = await request(app).put(`/api/inquiries/${list[0]._id}`).set(auth(staffToken))
      .send({ status: "closed", reply: "No visa needed for EU citizens." });
    expect(u.body.data.status).toBe("closed");
    expect(u.body.data.reply).toContain("visa");
  });
  test("contact form validates email and message", async () => {
    expect((await request(app).post("/api/inquiries").send({ name: "X", email: "x", message: "hello there" })).status).toBe(400);
    expect((await request(app).post("/api/inquiries").send({ name: "X", email: "x@example.com", message: "" })).status).toBe(400);
  });
});

describe("users", () => {
  test("duplicate emails are rejected", async () => {
    const r = await request(app).post("/api/users").set(auth(adminToken))
      .send({ name: "Dup", email: "STAFF@example.com", password: "Another-123" });
    expect(r.status).toBe(409);
  });
  test("short passwords are rejected", async () => {
    const r = await request(app).post("/api/users").set(auth(adminToken))
      .send({ name: "Short", email: "short@example.com", password: "123" });
    expect(r.status).toBe(400);
  });
  test("an admin cannot delete or demote themselves", async () => {
    const me = (await request(app).get("/api/auth/me").set(auth(adminToken))).body.user;
    expect((await request(app).delete(`/api/users/${me._id}`).set(auth(adminToken))).status).toBe(400);
    expect((await request(app).put(`/api/users/${me._id}`).set(auth(adminToken)).send({ role: "staff" })).status).toBe(400);
  });
  test("users can change their own password", async () => {
    const r = await request(app).put("/api/auth/password").set(auth(staffToken))
      .send({ currentPassword: "Staff-pass-123", newPassword: "New-staff-456" });
    expect(r.status).toBe(200);
    expect((await login("staff@example.com", "New-staff-456")).status).toBe(200);
  });
});

describe("dashboard stats", () => {
  test("returns counts, revenue and recent activity", async () => {
    const r = await request(app).get("/api/stats").set(auth(staffToken));
    expect(r.status).toBe(200);
    const d = r.body.data;
    expect(d.packages.total).toBe(9);
    expect(d.bookings.total).toBeGreaterThan(0);
    expect(d.months).toHaveLength(6);
    expect(d.topPackages[0].bookings).toBeGreaterThan(0);
  });
});

test("unknown routes return JSON 404", async () => {
  const r = await request(app).get("/api/nope");
  expect(r.status).toBe(404);
  expect(r.body.success).toBe(false);
});
