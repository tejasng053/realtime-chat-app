import test from 'node:test';
import assert from 'node:assert/strict';
import { registerChatHandlers } from '../src/sockets/chat.js';

test('chat handlers join a user room and relay typing to peers', () => {
  const handlers = {}; const joined = []; const relayed = [];
  const socket = { user: { sub: 'u1' }, join: (room) => joined.push(room), on: (event, fn) => { handlers[event] = fn; }, to: () => ({ emit: (...args) => relayed.push(args) }) };
  const io = { emit() {}, to: () => ({ emit() {} }) };
  registerChatHandlers(io, socket); handlers['chat:join']('c1'); handlers['chat:typing']({ conversationId: 'c1', isTyping: true });
  assert.deepEqual(joined, ['user:u1', 'conversation:c1']);
  assert.deepEqual(relayed[0], ['chat:typing', { conversationId: 'c1', userId: 'u1', isTyping: true }]);
});
