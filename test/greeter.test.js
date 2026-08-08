import test from "node:test";
import assert from "node:assert/strict";
import { welcome } from "../src/greeter.js";

test("returns an English greeting with a name", () => {
  assert.equal(
    welcome("Nazlı"),
    "Hello, Nazlı! The GitHub workflow is running through MCP.",
  );
});

test("uses GitHub when the name is empty", () => {
  assert.equal(
    welcome("   "),
    "Hello, GitHub! The GitHub workflow is running through MCP.",
  );
});
