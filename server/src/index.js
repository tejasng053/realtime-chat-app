import 'dotenv/config';
import http from 'http';
import mongoose from 'mongoose';
import { Server } from 'socket.io';
import { createApp } from './app.js';
import { socketAuth } from './middleware/auth.js';
import { registerChatHandlers } from './sockets/chat.js';

if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) throw new Error('MONGODB_URI and JWT_SECRET are required.');
const app = createApp(); const server = http.createServer(app);
const io = new Server(server, { cors: { origin: process.env.CLIENT_URL?.split(',') || true } });
io.use(socketAuth); io.on('connection', (socket) => registerChatHandlers(io, socket));
await mongoose.connect(process.env.MONGODB_URI);
server.listen(process.env.PORT || 5000, () => console.log(`API listening on ${process.env.PORT || 5000}`));
