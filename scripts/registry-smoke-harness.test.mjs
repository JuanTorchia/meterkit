import assert from "node:assert/strict";
import test from "node:test";
import {
  cleanupTemporaryDirectory,
  parseJsonObjectOutput,
} from "./registry-smoke-harness.mjs";

test("extracts a JSON object after package-manager progress output", () => {
  const output = [
    "? Verifying lockfile against supply-chain policies {strict} (211 entries)...",
    JSON.stringify(
      { accepts: [{ network: "solana-devnet", note: "contains {braces}" }] },
      null,
      2,
    ),
    "",
  ].join("\n");

  assert.deepEqual(parseJsonObjectOutput(output), {
    accepts: [{ network: "solana-devnet", note: "contains {braces}" }],
  });
});

test("cleanup configures retries and does not fail a passed cell", () => {
  let options;
  let warning = "";

  assert.doesNotThrow(() =>
    cleanupTemporaryDirectory("/tmp/registry-smoke", {
      remove: (_path, receivedOptions) => {
        options = receivedOptions;
        const error = new Error("directory not empty");
        error.code = "ENOTEMPTY";
        throw error;
      },
      writeWarning: (message) => {
        warning += message;
      },
    }),
  );
  assert.deepEqual(options, {
    recursive: true,
    force: true,
    maxRetries: 10,
    retryDelay: 100,
  });
  assert.match(warning, /deferred registry smoke cleanup \(ENOTEMPTY\)/);
});
