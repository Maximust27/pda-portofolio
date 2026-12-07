import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import locales from "../.quality/i18n/locales.js";

export const { localeCodes } = locales;

// Check leaf paths recursively, not just the first level of each dictionary.
export function messageKeys(value, prefix = "") {
  assert(value && typeof value === "object" && !Array.isArray(value), `Invalid message object: ${prefix || "root"}`);
  return Object.entries(value).flatMap(([key, child]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof child === "string") {
      assert(child.trim(), `Empty message: ${path}`);
      return [path];
    }
    return messageKeys(child, path);
  }).sort();
}

export function validateDictionaries(root = process.cwd()) {
  const reference = JSON.parse(readFileSync(resolve(root, "messages/en.json"), "utf8"));
  const expected = messageKeys(reference);
  for (const locale of localeCodes) {
    const messages = JSON.parse(readFileSync(resolve(root, `messages/${locale}.json`), "utf8"));
    assert.deepEqual(messageKeys(messages), expected, `Message keys differ for ${locale}`);
  }
  return expected.length;
}
