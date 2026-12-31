import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';
import { randomInt } from 'node:crypto';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: '*' } });
const rooms = new Map();
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function makeCode() {
  let code;
  do {
    code = Array.from({ length: 6 }, () => CODE_CHARS[randomInt(CODE_CHARS.length)]).join('');
  } while (rooms.has(code));
  return code;
}

function publicRoom(room) {
  return {
    code: room.code,
    name: room.name,
    game: room.game,
    privacy: room.privacy,
    maxPlayers: room.maxPlayers,
    hostId: room.hostId,
    players: [...room.players.values()].map(player => ({ id: player.id, name: player.name }))
  };
}

function sendRoomLists() {
  io.emit('rooms-updated', [...rooms.values()]
    .filter(room => room.privacy === 'Public')
    .map(publicRoom));
}

function leaveCurrentRoom(socket) {
  const code = socket.data.roomCode;
  if (!code) return;
  const room = rooms.get(code);
  socket.data.roomCode = null;
  if (room) {
    room.players.delete(socket.id);
    if (room.players.size === 0) {
      rooms.delete(code);
    } else {
      if (room.hostId === socket.id) room.hostId = room.players.keys().next().value;
      io.to(code).emit('room-updated', publicRoom(room));
    }
  }
  socket.leave(code);
  sendRoomLists();
}

function relayToRoomPeer(socket, target, event, payload) {
  const code = socket.data.roomCode;
  if (!code || typeof target !== 'string') return;
  const room = rooms.get(code);
  if (!room || !room.players.has(socket.id) || !room.players.has(target)) return;
  io.to(target).emit(event, { sender: socket.id, ...payload });
}

io.on('connection', socket => {
  socket.data.roomCode = null;
  socket.emit('rooms-updated', [...rooms.values()]
    .filter(room => room.privacy === 'Public')
    .map(publicRoom));

  socket.on('create-room', (input = {}, reply = () => {}) => {
    leaveCurrentRoom(socket);
    const name = String(input.name || 'My room').trim().slice(0, 32) || 'My room';
    const game = String(input.game || 'Super Mario World').trim().slice(0, 64);
    const playerName = String(input.playerName || 'Player 1').trim().slice(0, 20) || 'Player 1';
    const privacy = input.privacy === 'Private' ? 'Private' : 'Public';
    // First P2P milestone is deliberately two-player, keeping the connection topology simple.
    const room = {
      code: makeCode(), name, game, privacy, maxPlayers: 2,
      hostId: socket.id,
      players: new Map([[socket.id, { id: socket.id, name: playerName }]])
    };
    rooms.set(room.code, room);
    socket.join(room.code);
    socket.data.roomCode = room.code;
    reply({ ok: true, room: publicRoom(room), isHost: true });
    io.to(room.code).emit('room-updated', publicRoom(room));
    sendRoomLists();
  });

  socket.on('join-room', (input = {}, reply = () => {}) => {
    const code = String(input.code || '').trim().toUpperCase();
    const room = rooms.get(code);
    if (!room) return reply({ ok: false, error: 'Room not found.' });
    if (room.players.size >= room.maxPlayers) return reply({ ok: false, error: 'Room is full.' });
    leaveCurrentRoom(socket);
    const playerName = String(input.playerName || 'Player 2').trim().slice(0, 20) || 'Player 2';
    room.players.set(socket.id, { id: socket.id, name: playerName });
    socket.join(code);
    socket.data.roomCode = code;
    reply({ ok: true, room: publicRoom(room), isHost: false });
    io.to(code).emit('room-updated', publicRoom(room));
    sendRoomLists();
  });

  socket.on('arcade-chat', (message = '') => {
    const code = socket.data.roomCode;
    const room = code && rooms.get(code);
    if (!room || !room.players.has(socket.id)) return;
    const text = String(message).trim().slice(0, 160);
    if (!text) return;
    for (const playerId of room.players.keys()) {
      if (playerId !== socket.id) io.to(playerId).emit('arcade-chat', {
        sender: room.players.get(socket.id).name,
        message: text
      });
    }
  });
  socket.on('arcade-key', ({ action, code: keyCode, key } = {}) => {
    const roomCode = socket.data.roomCode;
    const room = roomCode && rooms.get(roomCode);
    if (!room || !room.players.has(socket.id) || room.hostId === socket.id) return;
    if (!['keydown', 'keyup'].includes(action) || typeof keyCode !== 'string' || keyCode.length > 24) return;
    io.to(room.hostId).emit('arcade-key', { action, code: keyCode, key: String(key || '').slice(0, 12) });
  });
  socket.on('arcade-frame', frame => {
    const roomCode = socket.data.roomCode;
    const room = roomCode && rooms.get(roomCode);
    if (!room || room.hostId !== socket.id || !room.players.has(socket.id)) return;
    const peerId = [...room.players.keys()].find(id => id !== socket.id);
    if (peerId && typeof frame === 'string' && frame.length <= 250000) io.to(peerId).volatile.emit('arcade-frame', frame);
  });
  socket.on('leave-room', () => leaveCurrentRoom(socket));
  socket.on('webrtc-offer', ({ target, offer } = {}) => relayToRoomPeer(socket, target, 'webrtc-offer', { offer }));
  socket.on('webrtc-answer', ({ target, answer } = {}) => relayToRoomPeer(socket, target, 'webrtc-answer', { answer }));
  socket.on('webrtc-ice-candidate', ({ target, candidate } = {}) => relayToRoomPeer(socket, target, 'webrtc-ice-candidate', { candidate }));
  socket.on('disconnect', () => leaveCurrentRoom(socket));
});

app.get('/health', (_req, res) => res.json({ ok: true, rooms: rooms.size }));

const PORT = Number(process.env.PORT) || 3000;
httpServer.listen(PORT, '0.0.0.0', () => {
  console.log(`Arcade multiplayer server running on http://localhost:${PORT}`);
});
