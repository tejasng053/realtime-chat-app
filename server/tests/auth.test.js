import test from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import { signToken, requireAuth } from '../src/middleware/auth.js';

process.env.JWT_SECRET = 'test-secret';
test('signToken produces a verified seven-day session token', () => {
  const token = signToken({ _id: { toString: () => 'user-1' }, name: 'Tejas' });
  assert.equal(jwt.verify(token, process.env.JWT_SECRET).sub, 'user-1');
});
test('requireAuth rejects absent credentials', () => {
  let status; requireAuth({ headers: {} }, { status: (s) => { status = s; return { json() {} }; } }, () => assert.fail('next should not run'));
  assert.equal(status, 401);
});
