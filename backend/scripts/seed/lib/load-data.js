'use strict';
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const DATA_DIR = path.resolve(__dirname, '../../../../frontend/data');
const FILES = ['settings', 'home', 'categories', 'brands', 'certifications', 'swatches', 'manufacturing', 'sustainability', 'company', 'quote', 'news', 'productBuilder', 'lookbook'];

// The data files are ES modules that import 'server-only'. Node needs --conditions=react-server
// (set by `npm run seed`) for that import to be a no-op.
async function loadData() {
  const data = {};
  for (const f of FILES) data[f] = await import(pathToFileURL(path.join(DATA_DIR, `${f}.js`)).href);
  return data;
}

module.exports = { loadData, DATA_DIR };
