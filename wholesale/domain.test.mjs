import {test} from 'node:test';
import assert from 'node:assert/strict';
import {quote} from './domain.mjs';
const catalog=[{id:'demo',packSize:16,packPrice:80000,stockPieces:48,pieceGrams:250}];
test('pack totals',()=>assert.deepEqual(quote([{id:'demo',quantity:2}],catalog),{packs:2,pieces:32,iqd:160000,grams:8000}));
test('duplicate lines cannot exceed stock',()=>assert.throws(()=>quote([{id:'demo',quantity:2},{id:'demo',quantity:2}],catalog)));
test('reject fractional packs',()=>assert.throws(()=>quote([{id:'demo',quantity:1.5}],catalog)));
test('unknown weight remains unknown',()=>assert.equal(quote([{id:'demo',quantity:1}],[{...catalog[0],pieceGrams:null}]).grams,null));
