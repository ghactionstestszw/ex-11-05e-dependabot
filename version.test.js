const test = require('node:test');
const assert = require('node:assert');
const semver = require('semver');
const ms = require('ms');
test('semver works', () => assert.ok(semver.gt('1.2.4', '1.2.3')));
test('ms works', () => assert.strictEqual(ms('1m'), 60000));
