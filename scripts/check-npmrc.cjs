#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');

const npmrc = path.join(__dirname, '..', '.npmrc');
if (!fs.existsSync(npmrc)) {
  console.error('Missing .npmrc — paste the Figma npm registry snippet into .npmrc (not .npmrc.example).');
  process.exit(1);
}

const lines = fs.readFileSync(npmrc, 'utf8').split(/\r?\n/).filter((line) => line.trim() && !line.trim().startsWith('#'));
const authLine = lines.find((line) => line.includes('_authToken'));
if (!authLine) {
  console.error('.npmrc is missing the _authToken line from Figma Admin → npm registry → View configuration.');
  process.exit(1);
}

const token = authLine.slice(authLine.lastIndexOf('=') + 1).trim();
if (!token.startsWith('figp_') || token.length < 30) {
  console.error('.npmrc auth token is missing or incomplete.');
  console.error('Line 2 must be one line ending with :_authToken=figp_... (copy the full snippet, then save .npmrc).');
  process.exit(1);
}

if (!lines.some((line) => line.includes('@devmaprivate:registry='))) {
  console.error('.npmrc is missing @devmaprivate:registry= from the Figma snippet.');
  process.exit(1);
}
