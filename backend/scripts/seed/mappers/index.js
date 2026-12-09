'use strict';
const { mapSettings } = require('./settings');
const { mapHome } = require('./home');
const { mapCatalog } = require('./catalog');
const { mapBuilder } = require('./builder');
const { mapRenders } = require('./renders');
const { mapManufacturing } = require('./manufacturing');
const { mapSustainability } = require('./sustainability');
const { mapAbout } = require('./about');
const { mapQuote } = require('./quote');
const { mapNews } = require('./news');

// `data` is the loaded frontend/data modules, keyed by file name (see load-data.js).
// Order matters: markets and partner countries come before the brands and partners that point at them.
function buildPlan(data) {
  const d = { ...data, settings: data.settings };
  return [
    ...mapSettings(d.settings),
    ...mapCatalog(d),
    ...mapRenders(d), // before the builder: publishing it needs every render
    ...mapBuilder(d), // after the categories: its related cards point at them
    ...mapManufacturing(d),
    ...mapSustainability(d),
    ...mapAbout(d),
    ...mapQuote(d),
    ...mapNews(d),
    ...mapHome(d), // last: the home page references nothing, but it is the biggest media user
  ];
}

module.exports = { buildPlan };
