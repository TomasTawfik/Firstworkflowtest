const test = require("node:test");
const assert = require("node:assert");

const addNumbers = require("../src/app");

test("should add two numbers correctly", () => {
  assert.strictEqual(addNumbers(5, 3), 8);
});
