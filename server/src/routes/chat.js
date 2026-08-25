import { Router } from 'express';
import User from '../models/User.js';
import Conversation from '../models/Conversation.js';
import Message from '../models/Message.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router(); router.use(requireAuth);
const isMember = (conversation, id) => conversation.participants.some((p) => p.toString() === id);

router.get('/users', async (req, res, next) => {
  try { res.json(await User.find({ _id: { $ne: req.user.sub } }).select('name email').sort('name')); } catch (e) { next(e); }
});
router.post('/conversations', async (req, res, next) => {
  try {
    const peerId = req.body.userId;
    if (!peerId || peerId === req.user.sub) return res.status(400).json({ error: 'Choose another user.' });
    let conversation = await Conversation.findOne({ participants: { $all: [req.user.sub, peerId], $size: 2 } });
    if (!conversation) conversation = await Conversation.create({ participants: [req.user.sub, peerId] });
    res.status(201).json(conversation);
  } catch (e) { next(e); }
});
router.get('/conversations/:id/messages', async (req, res, next) => {
  try {
    const conversation = await Conversation.findById(req.params.id);
    if (!conversation || !isMember(conversation, req.user.sub)) return res.status(404).json({ error: 'Conversation not found.' });
    res.json(await Message.find({ conversation: conversation._id }).sort('createdAt').populate('sender', 'name'));
  } catch (e) { next(e); }
});
export default router;
