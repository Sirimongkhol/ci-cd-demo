const request = require("supertest");
const app = require("../app");

const test = require("node:test");
const assert = require("node:assert");

test("GET / should return welcome message", async () => {
  const response = await request(app).get("/");

  assert.strictEqual(response.status, 200);
  assert.strictEqual(response.body.message, "Welcome to CI/CD Demo API");
});

test("GET /health should return healthy", async () => {
  const response = await request(app).get("/health");

  assert.strictEqual(response.status, 200);
  assert.strictEqual(response.body.status, "healthy");
});

test("GET /api/message should return message", async () => {
  const response = await request(app).get("/api/message");

  assert.strictEqual(response.status, 200);
  assert.strictEqual(response.body.version, "1.0.1");
});
