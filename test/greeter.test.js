import test from "node:test";
import assert from "node:assert/strict";
import { welcome } from "../src/greeter.js";

test("isimle karşılama metni üretir", () => {
  assert.equal(
    welcome("Nazlı"),
    "Merhaba, Nazlı! MCP ile GitHub iş akışı çalışıyor.",
  );
});

test("boş isimde GitHub varsayılanını kullanır", () => {
  assert.equal(
    welcome("   "),
    "Merhaba, GitHub! MCP ile GitHub iş akışı çalışıyor.",
  );
});
