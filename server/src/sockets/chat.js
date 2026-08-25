import Conversation from '../models/Conversation.js';
import Message from '../models/Message.js';

export function registerChatHandlers(io, socket) {
  const userRoom = `user:${socket.user.sub}`;
  socket.join(userRoom); io.emit('presence:update', { userId: socket.user.sub, online: true });
  socket.on('chat:join', (conversationId) => socket.join(`conversation:${conversationId}`));
  socket.on('chat:typing', ({ conversationId, isTyping }) => socket.to(`conversation:${conversationId}`).emit('chat:typing', { conversationId, userId: socket.user.sub, isTyping }));
  socket.on('chat:send', async ({ conversationId, body }, done = () => {}) => {
    try {
      if (!body?.trim()) throw new Error('Message cannot be empty.');
      const conversation = await Conversation.findById(conversationId);
      if (!conversation?.participants.some((id) => id.toString() === socket.user.sub)) throw new Error('Conversation unavailable.');
      const message = await Message.create({ conversation: conversationId, sender: socket.user.sub, body: body.trim() });
      conversation.lastMessage = message._id; await conversation.save();
      const outgoing = await message.populate('sender', 'name');
      io.to(`conversation:${conversationId}`).emit('chat:message', outgoing);
      done({ ok: true, message: outgoing });
    } catch (error) { done({ ok: false, error: error.message }); }
  });
  socket.on('disconnect', () => io.emit('presence:update', { userId: socket.user.sub, online: false }));
}
