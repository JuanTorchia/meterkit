import { rmSync } from "node:fs";

export function parseJsonObjectOutput(output) {
  const candidates = [];
  let start = -1;
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let index = 0; index < output.length; index += 1) {
    const character = output[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === '"') inString = false;
      continue;
    }
    if (character === '"' && depth > 0) {
      inString = true;
      continue;
    }
    if (character === "{") {
      if (depth === 0) start = index;
      depth += 1;
      continue;
    }
    if (character !== "}" || depth === 0) continue;
    depth -= 1;
    if (depth === 0) {
      candidates.push(output.slice(start, index + 1));
      start = -1;
    }
  }

  for (let index = candidates.length - 1; index >= 0; index -= 1) {
    try {
      const parsed = JSON.parse(candidates[index]);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed))
        return parsed;
    } catch {
      // Progress output may contain brace-delimited text that is not JSON.
    }
  }
  throw new Error("JSON_OBJECT_OUTPUT_NOT_FOUND");
}

export function cleanupTemporaryDirectory(
  path,
  {
    remove = rmSync,
    writeWarning = (message) => process.stderr.write(message),
  } = {},
) {
  try {
    remove(path, {
      recursive: true,
      force: true,
      maxRetries: 10,
      retryDelay: 100,
    });
  } catch (error) {
    const code = error?.code ?? "UNKNOWN";
    writeWarning(`warning: deferred registry smoke cleanup (${code})\n`);
  }
}
