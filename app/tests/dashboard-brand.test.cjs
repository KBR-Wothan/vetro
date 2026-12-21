'use strict';
// The dashboard header carries the Villa Gericke wordmark, not the Vetro one.
const assert = require('assert').strict;
const html = require('../service/dashboard.js')();

// Top bar (mobile): signet icon + wordmark
assert.match(html, /<span class="brand-mini"><img src="\/icon\.png"[^>]*><span class="wordmark">VILLA GERICKE<\/span><\/span>/,
  'top bar shows the Villa Gericke wordmark');

// Sidebar brand: signet icon + wordmark + place line, connection status preserved
assert.match(html, /<div class="brand"><img src="\/icon\.png"[^>]*><span class="wordmark">VILLA GERICKE<small class="place">POTSDAM · 1892<\/small><small id="connection" hidden><\/small><\/span><\/div>/,
  'sidebar brand shows the wordmark, the place line and keeps the connection status');

// The old lowercase "vetro" wordmark is gone from the brand spots
assert.doesNotMatch(html, />vetro</, 'the lowercase vetro wordmark is replaced');

// A display (serif) font token backs the wordmark, in the page and declared once
assert.match(html, /--vetro-font-display:/, 'a display font token exists');

console.log('PASS dashboard brand: Villa Gericke wordmark and place line in the header');
