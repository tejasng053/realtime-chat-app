# PulseChat — MERN real-time chat

PulseChat is a full-stack, one-to-one messaging application with persistent conversations and low-latency updates through Socket.IO.

## Features

- JWT-based registration and login with bcrypt password hashing
- One-to-one conversations stored in MongoDB
- Socket.IO live messages, typing indicators, and online/offline presence
- Responsive React interface for desktop and mobile
- Express JSON API with protected routes and health check

## Stack

React + Vite, Node.js, Express, MongoDB/Mongoose, Socket.IO, JWT, CSS.

## Local setup

1. Copy `.env.example` to `.env` and `client/.env.example` to `client/.env`.
2. Set `MONGODB_URI` and a long `JWT_SECRET` in the root `.env`; set `VITE_API_URL=http://localhost:5000` in the client file.
3. Run `npm install`, then `npm run dev`.

Run automated checks with `npm test` and build the client with `npm run build`.

## Deployment

- **Render:** create a Node Web Service with root directory `realtime-chat-app`, build command `npm install`, and start command `npm run start --workspace=server`. Set `MONGODB_URI`, `JWT_SECRET`, and `CLIENT_URL` to the Vercel URL.
- **Vercel:** import the repository, set root directory to `realtime-chat-app/client`, build command `npm run build`, output directory `dist`, and `VITE_API_URL` to the Render API URL.

Never commit `.env` files or database/JWT credentials.
