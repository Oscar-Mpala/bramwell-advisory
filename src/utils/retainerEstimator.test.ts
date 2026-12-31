import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppScopeUrl,
  calculateRetainerEstimate,
  parseScopeFromSearch,
  serializeScopeToQuery,
} from './retainerEstimator';

test('calculates starter Essential tier accurately ($280)', () => {
  const est = calculateRetainerEstimate({
    staff: '1-5',
    volume: 'up-to-120',
    addons: [],
  });
  assert.equal(est.basePrice, 280);
  assert.equal(est.staffAdjustment, 0);
  assert.equal(est.addonsTotal, 0);
  assert.equal(est.total, 280);
  assert.equal(est.recommendedTier, 'Essential');
});

test('reconciles Growth ($550) and Multi-Currency / Group ($980) tiers 1:1', () => {
  const growth = calculateRetainerEstimate({
    staff: '6-20',
    volume: '121-350',
    addons: ['vat', 'itf263'],
  });
  assert.equal(growth.total, 350 + 80 + 75 + 45); // 550
  assert.equal(growth.recommendedTier, 'Growth');

  const multi = calculateRetainerEstimate({
    staff: '21-40',
    volume: '351-700',
    addons: ['vat', 'dual-currency', 'itf263', 'cfo-call'],
  });
  assert.equal(multi.total, 480 + 160 + 75 + 100 + 45 + 120); // 980
  assert.equal(multi.recommendedTier, 'Multi-Currency / Group');
});

test('round-trips scope serialization and URL hydration cleanly', () => {
  const query = serializeScopeToQuery({
    staff: '21-40',
    volume: '351-700',
    addons: ['vat', 'dual-currency', 'itf263'],
  });
  const parsed = parseScopeFromSearch(`?${query}`);
  assert.ok(parsed);
  assert.equal(parsed.tier, 'Multi-Currency / Group');
  assert.equal(parsed.staff, '21-40');
  assert.equal(parsed.volume, '351-700');
  assert.equal(parsed.estimate, 860);
  assert.deepEqual(parsed.addons, ['vat', 'dual-currency', 'itf263']);
  assert.equal(parsed.addonLabels.length, 3);
});

test('formats WhatsApp scope message with USD total and selected add-ons', () => {
  const url = buildWhatsAppScopeUrl(
    {
      staff: '6-20',
      volume: '121-350',
      addons: ['vat', 'cfo-call'],
    },
    '263770000000'
  );
  assert.match(url, /^https:\/\/wa\.me\/263770000000\?text=/);
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /\$625 \/ month USD/);
  assert.match(decoded, /6–20 staff/);
  assert.match(decoded, /Monthly ZIMRA VAT Filing/);
  assert.match(decoded, /Monthly CFO Cash-Flow Call/);
});
