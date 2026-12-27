import { readFileSync } from "node:fs";

// Only ASCII spaces and tabs participate in a run.
const spaceOrTabRun = /[ \t]+/g;

// Multiline anchors recognize CR, LF, U+2028 and U+2029.
const lineEdgeSpace = /^ | $/gm;

/**
 * Normalize the entire file without splitting or rejoining lines.
 * Each original line separator stays in place, including both
 * characters of a CRLF pair.
 */
function normalize(text) {
  const collapsed = text.replace(spaceOrTabRun, " ");

  // Each edge now has at most one space, even on a blank line.
  return collapsed.replace(lineEdgeSpace, "");
}

/**
 * Decode the file in one read so a run can span any buffer boundary.
 */
function readNormalizedFile(path) {
  const text = readFileSync(path, "utf8");
  return normalize(text);
}

const inputPath = process.argv[2];

// Preserve the presence or absence of a final line break.
process.stdout.write(readNormalizedFile(inputPath));
