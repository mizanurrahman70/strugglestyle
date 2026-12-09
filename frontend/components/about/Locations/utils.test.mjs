import test from 'node:test';
import assert from 'node:assert/strict';
import { mapEmbedUrl, mapOpenUrl } from './utils.js';

const q = '2221 Powel Avenue, Bronx, NY 10462';

test('embed URL matches the legacy iframe src', () => {
  assert.equal(
    mapEmbedUrl(q),
    'https://www.google.com/maps?q=2221%20Powel%20Avenue%2C%20Bronx%2C%20NY%2010462&output=embed',
  );
});

test('open URL matches the legacy "Open in Google Maps" link', () => {
  assert.equal(
    mapOpenUrl(q),
    'https://www.google.com/maps/search/?api=1&query=2221%20Powel%20Avenue%2C%20Bronx%2C%20NY%2010462',
  );
});
