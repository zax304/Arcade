import Snes9xSDK from '@wasm-gaming/snes9x-wasm';
import { io } from 'socket.io-client';
import './style.css'

const games = [
  "Super Mario World",
  "Super Mario Kart",
  "The Legend of Zelda: A Link to the Past",
  "Super Metroid",
  "Donkey Kong Country",
  "Kirby Super Star",
  "Street Fighter II Turbo",
  "Contra III: The Alien Wars",
  "F-Zero"
];

let rooms = [];
let currentRoom = null;
let peerConnection = null;
let dataChannel = null;
let pendingIceCandidates = [];
let isRoomHost = false;
let hostVideoStream = null;
let hostVideoTrack = null;
let hostVideoSender = null;
let hostAudioStream = null;
let hostTabCaptureStream = null;
let hostAudioTrack = null;
let hostAudioSender = null;
let peerAudioElement = null;
let hostCaptureCanvas = null;
let hostCaptureTimer = null;
let dispatchingRemoteKey = false;

const app = document.querySelector("#app");

app.innerHTML = `
  <header class="topbar">
    <div class="logo">ARCADE<span>.</span></div>
    <nav>
      <a href="#rooms">Rooms</a>
      <a href="#games">Games</a>
      <a href="#controllers">Controllers</a>
    </nav>
    <button class="create-button" id="createRoom">Create room</button>
  </header>

  <main>
    <section class="hero">
      <p class="eyebrow">THE RETRO MULTIPLAYER HUB</p>
      <h1>Play together.<br><span>Stay retro.</span></h1>
      <p>Find a room, invite your friends and play classic SNES games together.</p>
      <a href="#rooms" class="primary-button">Explore rooms</a>
    </section>
<section class="rom-section">
  <div>
    <p class="eyebrow">YOUR LIBRARY</p>
    <h2>Load a SNES ROM</h2>
    <p>Select a locally stored ROM file to prepare it for the emulator.</p>
  </div>

  <label class="primary-button" for="romInput">
    Import ROM
  </label>
  <input id="romInput" type="file" accept=".sfc,.smc" hidden>
  <p id="romStatus">No ROM selected</p>
  <button type="button" class="join-button hidden" id="enableAudioStream">Enable game audio for Player 2</button>
  <div class="game-actions">
    <button type="button" class="join-button" id="fullscreenGame">Fullscreen game</button>
  </div>
  <div id="gameViewport" class="game-viewport">
    <div id="stage"></div>
    <div id="touchControls" class="touch-controls" aria-label="Touch game controls">
      <div class="touch-dpad">
        <button type="button" data-touch-control="up" aria-label="Up">▲</button>
        <button type="button" data-touch-control="left" aria-label="Left">◀</button>
        <button type="button" data-touch-control="down" aria-label="Down">▼</button>
        <button type="button" data-touch-control="right" aria-label="Right">▶</button>
      </div>
      <div class="touch-meta">
        <button type="button" data-touch-control="select">SELECT</button>
        <button type="button" data-touch-control="start">START</button>
      </div>
      <div class="touch-face">
        <button type="button" data-touch-control="x">X</button>
        <button type="button" data-touch-control="y">Y</button>
        <button type="button" data-touch-control="a">A</button>
        <button type="button" data-touch-control="b">B</button>
      </div>
      <div class="touch-shoulders">
        <button type="button" data-touch-control="l">L</button>
        <button type="button" data-touch-control="r">R</button>
      </div>
    </div>
  </div>
</section>

    <section class="controllers-section" id="controllers">
      <div class="section-heading">
        <div>
          <p class="eyebrow">INPUT SETTINGS</p>
          <h2>Controllers</h2>
        </div>
        <span class="platform-tag" id="controllerCount">0 CONNECTED</span>
      </div>

      <div class="controller-panel">
        <div class="controller-status">
          <h3>Connected gamepads</h3>
          <p class="controller-hint">Connect a controller, then press any button to let the browser detect it.</p>
          <div id="gamepadList" class="gamepad-list">
            <p class="empty-controller">No controllers detected.</p>
          </div>
        </div>

        <div class="controller-settings" id="p1KeyboardSettings">
          <h3>Keyboard · Player 1</h3>
          <p class="controller-hint">Select a key, then press the replacement key.</p>
          <div id="keyboardMappings" class="mapping-list"></div>
        </div>

        <div class="controller-settings" id="gamepadSettings">
          <h3>Gamepad buttons</h3>
          <p class="controller-hint">This button layout applies to every connected gamepad.</p>
          <div id="gamepadMappings" class="mapping-list"></div>
        </div>
        <div class="controller-settings hidden" id="p2KeyboardSettings">
          <h3>Keyboard · Player 2</h3>
          <p class="controller-hint">These keys are sent to the host as Player 2 inputs. Changes only affect your browser.</p>
          <div id="p2KeyboardMappings" class="mapping-list"></div>
        </div>
        <p id="controllerStatus" class="controller-hint" aria-live="polite">Changes apply when a ROM is running.</p>
      </div>
    </section>

    <section class="games-section" id="games">
      <div class="section-heading">
        <div>
          <p class="eyebrow">THE LIBRARY</p>
          <h2>SNES games</h2>
        </div>
        <span class="platform-tag">SUPER NINTENDO</span>
      </div>
      <div class="game-list" id="gameList"></div>
    </section>

    <section class="rooms-section" id="rooms">
      <div class="section-heading">
        <div>
          <p class="eyebrow">PLAY WITH OTHERS</p>
          <h2>Active rooms</h2>
        </div>
        <span id="roomCount"></span>
      </div>

      <div class="room-list" id="roomList"></div>

      <div class="join-code-panel">
        <h3>Join with a room code</h3>
        <p>Enter a code shared by the room host.</p>
        <form id="joinCodeForm">
          <input id="joinRoomCode" maxlength="8" placeholder="ENTER CODE" autocomplete="off" required>
          <button class="join-button" type="submit">Find room</button>
        </form>
        <p id="joinCodeStatus" aria-live="polite"></p>
      </div>

      <div class="live-lobby hidden" id="liveLobby">
        <div class="lobby-heading">
          <div><p class="eyebrow">LIVE SESSION</p><h3 id="lobbyTitle">Room lobby</h3></div>
          <button type="button" class="copy-code-button" id="leaveRoom">Leave room</button>
        </div>
        <p class="lobby-code">ROOM CODE: <strong id="lobbyCode"></strong></p>
        <p id="connectionStatus" class="connection-status">Waiting for another player...</p>
        <button type="button" class="join-button" id="enablePeerAudio" disabled>Enable incoming game audio</button>
        <div id="lobbyPlayers" class="lobby-players"></div>
        <div class="p2p-test">
          <h4>Peer-to-peer connection test</h4>
          <p>Once the direct connection is open, send a test message to the other player.</p>
          <form id="p2pMessageForm">
            <input id="p2pMessage" maxlength="160" placeholder="Type a test message" autocomplete="off">
            <button class="join-button" type="submit" id="sendP2PMessage" disabled>Send</button>
          </form>
          <div id="p2pMessages" class="p2p-messages" aria-live="polite"></div>
        </div>
      </div>
    </section>
  </main>

  <div class="modal hidden" id="roomModal">
    <div class="modal-content">
      <button class="close-button" id="closeModal">×</button>
      <p class="eyebrow">NEW SESSION</p>
      <h2>Create a room</h2>

      <form id="roomForm">
        <label>Your player name</label>
        <input id="playerName" placeholder="Player 1" maxlength="20" required>

        <label>Room name</label>
        <input id="roomName" placeholder="My SNES room" required>

        <label>Game</label>
        <select id="roomGame">
          ${games.map(game => `<option>${game}</option>`).join("")}
        </select>

        <label>Maximum players</label>
        <select id="maxPlayers" disabled>
          <option value="2">2 players (P2P test)</option>
        </select>

        <label>Privacy</label>
        <select id="privacy">
          <option>Public</option>
          <option>Private</option>
        </select>

        <button class="primary-button" type="submit">Create room</button>
      </form>
    </div>
  </div>
`;

const gameList = document.querySelector("#gameList");
const roomList = document.querySelector("#roomList");
const roomCount = document.querySelector("#roomCount");
const modal = document.querySelector("#roomModal");

function renderGames() {
  gameList.innerHTML = games.map(game => `
    <div class="game-card">
      <span class="game-icon">🎮</span>
      <span>${game}</span>
    </div>
  `).join("");
}

const serverUrl = 'https://arcade-1gfy.onrender.com';
const socket = io(serverUrl);
const liveLobby = document.querySelector("#liveLobby");
const joinCodeStatus = document.querySelector("#joinCodeStatus");
const connectionStatus = document.querySelector("#connectionStatus");
const lobbyPlayers = document.querySelector("#lobbyPlayers");
const p2pMessages = document.querySelector("#p2pMessages");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function renderRooms() {
  roomCount.textContent = `${rooms.length} public rooms`;
  if (!rooms.length) {
    roomList.innerHTML = '<p class="empty-rooms">No public rooms yet. Create one to get started.</p>';
    return;
  }
  roomList.innerHTML = rooms.map(room => `
    <article class="room-card">
      <div class="room-info">
        <span class="platform-tag">SNES</span>
        <h3>${escapeHTML(room.name)}</h3>
        <p>${escapeHTML(room.game)}</p>
        <small>Hosted by ${escapeHTML(room.players[0]?.name || 'Player')}</small>
        <small class="room-code">CODE: <strong>${escapeHTML(room.code)}</strong></small>
      </div>
      <div class="room-details">
        <span>${room.players.length}/${room.maxPlayers} players</span>
        <button class="copy-code-button" data-copy-code="${escapeHTML(room.code)}">Copy code</button>
        <button class="join-button" data-join-code="${escapeHTML(room.code)}" ${room.players.length >= room.maxPlayers ? 'disabled' : ''}>Join</button>
      </div>
    </article>
  `).join('');

  roomList.querySelectorAll('[data-copy-code]').forEach(button => {
    button.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(button.dataset.copyCode); button.textContent = 'Copied'; }
      catch { button.textContent = button.dataset.copyCode; }
    });
  });
  roomList.querySelectorAll('[data-join-code]').forEach(button => {
    button.addEventListener('click', () => joinRoom(button.dataset.joinCode));
  });
}

function showLobby(room) {
  currentRoom = room;
  liveLobby.classList.remove('hidden');
  document.querySelector('#lobbyTitle').textContent = room.name;
  document.querySelector('#lobbyCode').textContent = room.code;
  lobbyPlayers.innerHTML = room.players.map((player, index) => `
    <div class="lobby-player"><span class="gamepad-dot"></span><span>${escapeHTML(player.name)}${player.id === room.hostId ? ' · Host' : ''}</span><small>Player ${index + 1}</small></div>
  `).join('');
  if (room.players.length < 2) connectionStatus.textContent = 'Room is live. Waiting for another player...';
  document.querySelector('#sendP2PMessage').disabled = room.players.length < 2 || !socket.connected;
  updateControllerPanels();
  roomList.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function resetPeerConnection() {
  if (dataChannel) { dataChannel.close(); dataChannel = null; }
  if (peerConnection) { peerConnection.close(); peerConnection = null; }
  pendingIceCandidates = [];
  document.querySelector('#sendP2PMessage').disabled = true;
}

function addP2PMessage(label, message) {
  const line = document.createElement('p');
  line.textContent = `${label}: ${message}`;
  p2pMessages.append(line);
  p2pMessages.scrollTop = p2pMessages.scrollHeight;
}

function setupDataChannel(channel) {
  dataChannel = channel;
  channel.onopen = () => {
    connectionStatus.textContent = 'Direct peer-to-peer connection established.';
    document.querySelector('#sendP2PMessage').disabled = false;
    addP2PMessage('System', 'Data channel is open. You can send test messages.');
  };
  channel.onclose = () => {
    connectionStatus.textContent = 'Peer-to-peer connection closed.';
    document.querySelector('#sendP2PMessage').disabled = true;
  };
  channel.onmessage = event => {
    let payload;
    try { payload = JSON.parse(event.data); } catch { payload = null; }

    if (isRoomHost && payload?.type === 'remote-key' && P2_DEFAULT_CODES.has(payload.code) && ['keydown', 'keyup'].includes(payload.action)) {
      dispatchingRemoteKey = true;
      document.dispatchEvent(new KeyboardEvent(payload.action, {
        code: payload.code,
        key: payload.key || '',
        bubbles: true,
        cancelable: true
      }));
      dispatchingRemoteKey = false;
      return;
    }

    addP2PMessage('Peer', event.data);
  };
}

function createPeerConnection() {
  if (peerConnection) return peerConnection;
  peerConnection = new RTCPeerConnection({
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun.cloudflare.com:3478' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' }
    ]
  });
  peerConnection.onicecandidate = event => {
    if (event.candidate && currentRoom) {
      const peer = currentRoom.players.find(player => player.id !== socket.id);
      if (peer) socket.emit('webrtc-ice-candidate', { target: peer.id, candidate: event.candidate });
    }
  };
  peerConnection.onconnectionstatechange = () => {
    if (['failed', 'disconnected'].includes(peerConnection?.connectionState)) {
      connectionStatus.textContent = 'Direct connection unavailable. Arcade relay is handling video, chat and Player 2 controls.';
    }
  };
  peerConnection.ondatachannel = event => setupDataChannel(event.channel);
  peerConnection.ontrack = event => {
    if (isRoomHost) return;

    if (event.track.kind === 'audio') {
      peerAudioElement = document.querySelector('#peerGameAudio');
      if (!peerAudioElement) {
        peerAudioElement = document.createElement('audio');
        peerAudioElement.id = 'peerGameAudio';
        peerAudioElement.autoplay = true;
        peerAudioElement.controls = true;
        peerAudioElement.playsInline = true;
        document.querySelector('#liveLobby').append(peerAudioElement);
      }
      peerAudioElement.srcObject = event.streams?.[0] || new MediaStream([event.track]);
      document.querySelector('#enablePeerAudio').disabled = false;
      peerAudioElement.play().catch(() => {
        connectionStatus.textContent = 'Game audio received. Press “Enable incoming game audio” to hear it.';
      });
      return;
    }
    if (event.track.kind !== 'video') return;

    // addTransceiver('video') does not associate a MediaStream with the
    // remote track, so event.streams can legitimately be empty. Build one.
    const incomingStream = event.streams?.[0] || new MediaStream([event.track]);
    let video = document.querySelector('#peerGameVideo');

    if (!video) {
      video = document.createElement('video');
      video.id = 'peerGameVideo';
      video.autoplay = true;
      video.playsInline = true;
      video.muted = true;
      const stage = document.querySelector('#stage');
      stage.replaceChildren(video);
      stage.classList.add('remote-game-stage');
    }

    video.srcObject = incomingStream;
    const playRemoteVideo = () => {
      video.play().then(() => {
        connectionStatus.textContent = 'Receiving the host game stream.';
      }).catch(error => {
        console.warn('Remote video playback needs user interaction:', error);
        connectionStatus.textContent = 'Video received. Click the game area to start playback.';
      });
    };

    event.track.addEventListener('unmute', playRemoteVideo, { once: true });
    if (event.track.readyState === 'live') playRemoteVideo();
    connectionStatus.textContent = 'Video track received. Waiting for frames...';
  };
  if (isRoomHost) {
    const transceiver = peerConnection.addTransceiver('video', { direction: 'sendonly' });
    hostVideoSender = transceiver.sender;
    if (hostVideoTrack) hostVideoSender.replaceTrack(hostVideoTrack).catch(console.error);
    const audioTransceiver = peerConnection.addTransceiver('audio', { direction: 'sendonly' });
    hostAudioSender = audioTransceiver.sender;
    if (hostAudioTrack) hostAudioSender.replaceTrack(hostAudioTrack).catch(console.error);
  }
  return peerConnection;
}

async function startHostOffer() {
  if (!currentRoom || currentRoom.hostId !== socket.id || currentRoom.players.length < 2 || peerConnection) return;
  const peer = currentRoom.players.find(player => player.id !== socket.id);
  if (!peer) return;
  try {
    connectionStatus.textContent = 'Establishing direct peer connection...';
    const pc = createPeerConnection();
    setupDataChannel(pc.createDataChannel('arcade-test'));
    if (hostVideoSender && hostVideoTrack) await hostVideoSender.replaceTrack(hostVideoTrack);
    if (hostAudioSender && hostAudioTrack) await hostAudioSender.replaceTrack(hostAudioTrack);
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    socket.emit('webrtc-offer', { target: peer.id, offer: pc.localDescription });
  } catch (error) {
    console.error(error);
    connectionStatus.textContent = `Connection setup failed: ${error.message}`;
  }
}

async function joinRoom(code) {
  if (!socket.connected) { joinCodeStatus.textContent = 'Connecting to Arcade server...'; return; }
  const playerName = document.querySelector('#playerName')?.value.trim() || 'Player';
  socket.emit('join-room', { code, playerName }, response => {
    if (!response?.ok) { joinCodeStatus.textContent = response?.error || 'Could not join room.'; return; }
    isRoomHost = false;
    resetPeerConnection();
    p2pMessages.innerHTML = '';
    showLobby(response.room);
    joinCodeStatus.textContent = '';
  });
}

socket.on('connect', () => {
  joinCodeStatus.textContent = 'Connected to Arcade multiplayer server.';
});
socket.on('connect_error', error => {
  joinCodeStatus.textContent = `Server connection failed: ${error.message}`;
});
socket.on('rooms-updated', nextRooms => { rooms = nextRooms; renderRooms(); });
socket.on('room-updated', room => {
  if (currentRoom && room.code === currentRoom.code) {
    showLobby(room);
    if (isRoomHost) startHostOffer();
  }
});
socket.on('webrtc-offer', async ({ sender, offer }) => {
  try {
    connectionStatus.textContent = 'Receiving peer connection...';
    const pc = createPeerConnection();
    await pc.setRemoteDescription(offer);
    for (const candidate of pendingIceCandidates) await pc.addIceCandidate(candidate);
    pendingIceCandidates = [];
    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    socket.emit('webrtc-answer', { target: sender, answer: pc.localDescription });
  } catch (error) {
    console.error(error);
    connectionStatus.textContent = `Could not accept connection: ${error.message}`;
  }
});
socket.on('webrtc-answer', async ({ answer }) => {
  try {
    if (!peerConnection) return;
    await peerConnection.setRemoteDescription(answer);
    for (const candidate of pendingIceCandidates) await peerConnection.addIceCandidate(candidate);
    pendingIceCandidates = [];
  } catch (error) {
    console.error(error);
    connectionStatus.textContent = `Could not finish connection: ${error.message}`;
  }
});
socket.on('webrtc-ice-candidate', async ({ candidate }) => {
  try {
    if (peerConnection?.remoteDescription) await peerConnection.addIceCandidate(candidate);
    else pendingIceCandidates.push(candidate);
  } catch (error) { console.warn('ICE candidate rejected:', error); }
});
socket.on('disconnect', () => {
  connectionStatus.textContent = 'Disconnected from Arcade server.';
  resetPeerConnection();
});
socket.on('arcade-chat', ({ sender, message } = {}) => {
  if (typeof message === 'string') addP2PMessage(sender || 'Peer', message);
});
socket.on('arcade-key', ({ action, code, key } = {}) => {
  if (!isRoomHost || !P2_DEFAULT_CODES.has(code) || !['keydown', 'keyup'].includes(action)) return;
  dispatchingRemoteKey = true;
  document.dispatchEvent(new KeyboardEvent(action, { code, key: key || '', bubbles: true, cancelable: true }));
  dispatchingRemoteKey = false;
});
socket.on('arcade-frame', frame => {
  if (isRoomHost || typeof frame !== 'string') return;
  if (peerConnection?.connectionState === 'connected' && document.querySelector('#peerGameVideo')) return;
  let image = document.querySelector('#peerGameFrame');
  if (!image) {
    image = document.createElement('img');
    image.id = 'peerGameFrame';
    image.alt = 'Host game stream';
    image.decoding = 'async';
    image.style.width = '100%';
    image.style.height = '100%';
    image.style.objectFit = 'contain';
    const stage = document.querySelector('#stage');
    stage.replaceChildren(image);
    stage.classList.add('remote-game-stage');
  }
  image.src = frame;
  connectionStatus.textContent = 'Receiving the host game stream through Arcade relay.';
});

document.querySelector('#createRoom').addEventListener('click', () => modal.classList.remove('hidden'));
document.querySelector('#closeModal').addEventListener('click', () => modal.classList.add('hidden'));
document.querySelector('#roomForm').addEventListener('submit', event => {
  event.preventDefault();
  if (!socket.connected) { joinCodeStatus.textContent = 'Arcade server is not connected.'; return; }
  const input = {
    playerName: document.querySelector('#playerName').value.trim() || 'Player 1',
    name: document.querySelector('#roomName').value,
    game: document.querySelector('#roomGame').value,
    maxPlayers: 2,
    privacy: document.querySelector('#privacy').value
  };
  socket.emit('create-room', input, response => {
    if (!response?.ok) { joinCodeStatus.textContent = response?.error || 'Could not create room.'; return; }
    isRoomHost = true;
    resetPeerConnection();
    p2pMessages.innerHTML = '';
    showLobby(response.room);
    if (emulator) startHostVideoStream();
    modal.classList.add('hidden');
    event.target.reset();
  });
});
document.querySelector('#joinCodeForm').addEventListener('submit', event => {
  event.preventDefault();
  joinRoom(document.querySelector('#joinRoomCode').value.trim().toUpperCase());
});
document.querySelector('#enablePeerAudio').addEventListener('click', async () => {
  if (!peerAudioElement) return;
  try {
    peerAudioElement.muted = false;
    await peerAudioElement.play();
    connectionStatus.textContent = 'Receiving the host game stream with audio.';
  } catch (error) {
    connectionStatus.textContent = `Could not start audio: ${error.message}`;
  }
});

function stopTabAudioCapture(updateStatus = true) {
  const capture = hostTabCaptureStream;
  hostTabCaptureStream = null;
  hostAudioStream = null;
  hostAudioTrack = null;

  if (capture) capture.getTracks().forEach(track => track.stop());
  if (hostAudioSender) hostAudioSender.replaceTrack(null).catch(console.error);

  const button = document.querySelector('#enableAudioStream');
  if (button) button.textContent = 'Enable game audio for Player 2';
  if (updateStatus) {
    document.querySelector('#romStatus').textContent = 'Game audio sharing stopped.';
  }
}

async function startTabAudioCapture() {
  if (!isRoomHost || !currentRoom) {
    document.querySelector('#romStatus').textContent = 'Create a room as Player 1 before enabling audio streaming.';
    return;
  }
  if (!navigator.mediaDevices?.getDisplayMedia) {
    document.querySelector('#romStatus').textContent = 'This browser does not support tab-audio capture.';
    return;
  }

  try {
    document.querySelector('#romStatus').textContent = 'Choose the Arcade tab and enable Share tab audio in the browser prompt.';
    // Keep the complete capture session alive. Stopping its video track immediately
    // can cause some browsers to end the associated tab-audio capture as well.
    const capture = await navigator.mediaDevices.getDisplayMedia({
      video: { displaySurface: 'browser' },
      audio: true,
      preferCurrentTab: true
    });
    const audioTrack = capture.getAudioTracks()[0];

    if (!audioTrack) {
      capture.getTracks().forEach(track => track.stop());
      document.querySelector('#romStatus').textContent = 'No tab audio was shared. Select the Arcade tab and enable Share tab audio.';
      return;
    }

    // Only replace a previous session after the new audio track is confirmed.
    const previousCapture = hostTabCaptureStream;
    hostTabCaptureStream = capture;
    hostAudioStream = new MediaStream([audioTrack]);
    hostAudioTrack = audioTrack;
    audioTrack.enabled = true;
    if (previousCapture) previousCapture.getTracks().forEach(track => track.stop());

    audioTrack.addEventListener('ended', () => {
      if (hostAudioTrack !== audioTrack) return;
      stopTabAudioCapture(false);
      document.querySelector('#romStatus').textContent = 'Tab-audio sharing ended. Enable game audio to start again.';
    }, { once: true });

    if (hostAudioSender) await hostAudioSender.replaceTrack(audioTrack);
    document.querySelector('#enableAudioStream').textContent = 'Stop sharing game audio';
    document.querySelector('#romStatus').textContent = hostAudioSender
      ? 'Game audio is attached to the Player 2 connection.'
      : 'Game audio captured. It will be attached when Player 2 connects.';
  } catch (error) {
    document.querySelector('#romStatus').textContent = error?.name === 'NotAllowedError'
      ? 'Tab-audio sharing was cancelled.'
      : `Audio sharing was not started: ${error.message}`;
  }
}

document.querySelector('#enableAudioStream').addEventListener('click', () => {
  if (hostTabCaptureStream) stopTabAudioCapture();
  else startTabAudioCapture();
});

document.querySelector('#leaveRoom').addEventListener('click', () => {
  socket.emit('leave-room');
  if (isRoomHost) stopTabAudioCapture(false);
  resetPeerConnection();
  if (isRoomHost) {
    if (hostVideoStream) hostVideoStream.getTracks().forEach(track => track.stop());
    if (hostCaptureTimer) clearInterval(hostCaptureTimer);
    hostVideoStream = hostAudioStream = null;
    hostTabCaptureStream = null;
    hostVideoTrack = hostAudioTrack = null;
    hostVideoSender = hostAudioSender = null;
  }
  currentRoom = null;
  isRoomHost = false;
  updateControllerPanels();
  liveLobby.classList.add('hidden');
  p2pMessages.innerHTML = '';
});
document.querySelector('#p2pMessageForm').addEventListener('submit', event => {
  event.preventDefault();
  const input = document.querySelector('#p2pMessage');
  const message = input.value.trim();
  if (!message || !currentRoom || currentRoom.players.length < 2 || !socket.connected) return;
  socket.emit('arcade-chat', message);
  addP2PMessage('You', message);
  input.value = '';
});

renderGames();
renderRooms();
let emulator = null;

const P2_DEFAULT_KEYS = {
  up: 'KeyI', down: 'KeyK', left: 'KeyJ', right: 'KeyL',
  b: 'KeyN', a: 'KeyH', y: 'KeyB', x: 'KeyG',
  l: 'KeyT', r: 'KeyY', start: 'Digit2', select: 'Digit1'
};
const P2_DEFAULT_CODES = new Set(Object.values(P2_DEFAULT_KEYS));
const p2Labels = {
  up: 'Up', down: 'Down', left: 'Left', right: 'Right',
  b: 'B', a: 'A', y: 'Y', x: 'X', l: 'L', r: 'R', start: 'Start', select: 'Select'
};
const p2KeyboardMappings = document.querySelector('#p2KeyboardMappings');
let p2KeyBindings = { ...P2_DEFAULT_KEYS };
try {
  const savedP2 = JSON.parse(localStorage.getItem('arcade-p2-key-bindings') || 'null');
  if (savedP2 && typeof savedP2 === 'object') {
    for (const control of Object.keys(P2_DEFAULT_KEYS)) {
      if (typeof savedP2[control] === 'string') p2KeyBindings[control] = savedP2[control];
    }
  }
} catch { /* Ignore invalid local settings. */ }

function renderP2KeyboardMappings() {
  p2KeyboardMappings.innerHTML = Object.entries(p2Labels).map(([control, label]) => `
    <div class="mapping-row">
      <span>${label}</span>
      <button type="button" class="mapping-key" data-p2-key-control="${control}">${keyName(p2KeyBindings[control])}</button>
    </div>
  `).join('');
  p2KeyboardMappings.querySelectorAll('[data-p2-key-control]').forEach(button => {
    button.addEventListener('click', () => {
      const control = button.dataset.p2KeyControl;
      const previousCode = p2KeyBindings[control];
      button.textContent = 'Press a key...';
      button.classList.add('listening');
      const capture = event => {
        event.preventDefault();
        event.stopPropagation();
        if (event.code === 'Escape') {
          window.removeEventListener('keydown', capture, true);
          renderP2KeyboardMappings();
          return;
        }
        const duplicate = Object.keys(p2KeyBindings).find(key => key !== control && p2KeyBindings[key] === event.code);
        p2KeyBindings[control] = event.code;
        if (duplicate) p2KeyBindings[duplicate] = previousCode;
        localStorage.setItem('arcade-p2-key-bindings', JSON.stringify(p2KeyBindings));
        window.removeEventListener('keydown', capture, true);
        renderP2KeyboardMappings();
        controllerStatus.textContent = 'Player 2 keyboard settings saved in this browser.';
      };
      window.addEventListener('keydown', capture, true);
    });
  });
}

function updateControllerPanels() {
  const isPeer = Boolean(currentRoom && !isRoomHost);
  document.querySelector('#p1KeyboardSettings').classList.toggle('hidden', isPeer);
  document.querySelector('#gamepadSettings').classList.toggle('hidden', isPeer);
  document.querySelector('#p2KeyboardSettings').classList.toggle('hidden', !isPeer);
  document.querySelector('#touchControls').dataset.player = isPeer ? '2' : '1';
  document.querySelector('#enableAudioStream').classList.toggle('hidden', !isRoomHost || !currentRoom);
}

function startHostVideoStream() {
  if (!isRoomHost) return;
  const sourceCanvas = document.querySelector('#stage canvas');
  if (!sourceCanvas) {
    document.querySelector('#romStatus').textContent += ' (Screen streaming unavailable until the game canvas appears.)';
    return;
  }
  if (hostVideoStream) hostVideoStream.getTracks().forEach(track => track.stop());
  if (hostCaptureTimer) clearInterval(hostCaptureTimer);
  hostVideoStream = sourceCanvas.captureStream?.(30) || null;
  hostVideoTrack = hostVideoStream?.getVideoTracks()[0] || null;
  if (hostVideoSender && hostVideoTrack) hostVideoSender.replaceTrack(hostVideoTrack).catch(console.error);

  const relayCanvas = document.createElement('canvas');
  const scale = Math.min(1, 640 / sourceCanvas.width);
  relayCanvas.width = Math.max(1, Math.round(sourceCanvas.width * scale));
  relayCanvas.height = Math.max(1, Math.round(sourceCanvas.height * scale));
  const context = relayCanvas.getContext('2d');
  hostCaptureTimer = setInterval(() => {
    if (!currentRoom || !isRoomHost || !context) return;
    if (peerConnection?.connectionState === 'connected' && hostVideoSender?.track === hostVideoTrack) return;
    context.drawImage(sourceCanvas, 0, 0, relayCanvas.width, relayCanvas.height);
    const frame = relayCanvas.toDataURL('image/jpeg', 0.45);
    if (frame.length <= 250000) socket.volatile.emit('arcade-frame', frame);
  }, 33);
}
function blockHostLocalP2Input(event) {
  if (isRoomHost && currentRoom?.players.length > 1 && !dispatchingRemoteKey && P2_DEFAULT_CODES.has(event.code)) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}
window.addEventListener('keydown', blockHostLocalP2Input, true);
window.addEventListener('keyup', blockHostLocalP2Input, true);
window.addEventListener('keydown', event => forwardPeerKey(event, 'keydown'));
window.addEventListener('keyup', event => forwardPeerKey(event, 'keyup'));
function forwardPeerKey(event, action) {
  if (isRoomHost || !currentRoom || !socket.connected) return;
  const target = event.target;
  if (target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(target.tagName))) return;
  const control = Object.keys(p2KeyBindings).find(name => p2KeyBindings[name] === event.code);
  if (!control) return;
  event.preventDefault();
  socket.emit('arcade-key', { action, code: P2_DEFAULT_KEYS[control], key: event.key });
}

// Snes9x exposes Player 1 keyboard mapping and one shared gamepad mapping.
const controllerControls = {
  keys: {},
  buttons: {
    b: 0, a: 1, y: 2, x: 3, l: 4, r: 5,
    select: 8, start: 9, up: 12, down: 13, left: 14, right: 15
  }
};

const controlLabels = {
  up: "Up", down: "Down", left: "Left", right: "Right",
  a: "A", b: "B", x: "X", y: "Y",
  l: "L", r: "R", start: "Start", select: "Select"
};
const keyboardMappings = document.querySelector("#keyboardMappings");
const gamepadMappings = document.querySelector("#gamepadMappings");
const gamepadList = document.querySelector("#gamepadList");
const controllerStatus = document.querySelector("#controllerStatus");

function keyName(code) {
  const names = {
    ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→",
    Enter: "Enter", ShiftRight: "Right Shift", Space: "Space"
  };
  return names[code] || code.replace(/^Key/, "").replace(/^Digit/, "");
}

function renderKeyboardMappings() {
  keyboardMappings.innerHTML = Object.entries(controlLabels).map(([control, label]) => `
    <div class="mapping-row">
      <span>${label}</span>
      <button type="button" class="mapping-key" data-key-control="${control}">${controllerControls.keys[control] ? keyName(controllerControls.keys[control]) : "Default"}</button>
    </div>
  `).join("");

  keyboardMappings.querySelectorAll("[data-key-control]").forEach(button => {
    button.addEventListener("click", () => {
      const control = button.dataset.keyControl;
      button.textContent = "Press a key...";
      button.classList.add("listening");

      const capture = event => {
        event.preventDefault();
        event.stopPropagation();
        if (event.code === "Escape") {
          window.removeEventListener("keydown", capture, true);
          renderKeyboardMappings();
          return;
        }
        controllerControls.keys[control] = event.code;
        window.removeEventListener("keydown", capture, true);
        applyControllerControls();
        renderKeyboardMappings();
      };
      window.addEventListener("keydown", capture, true);
    });
  });
}

const p1TouchCodes = {
  up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight',
  a: 'KeyS', b: 'KeyX', x: 'KeyA', y: 'KeyZ', l: 'KeyQ', r: 'KeyW',
  start: 'Enter', select: 'ShiftRight'
};

function sendTouchInput(control, action) {
  const isPeer = Boolean(currentRoom && !isRoomHost);
  if (isPeer) {
    if (!socket.connected || !currentRoom) return;
    socket.emit('arcade-key', { action, code: P2_DEFAULT_KEYS[control], key: '' });
    return;
  }
  const code = p1TouchCodes[control];
  if (!code) return;
  window.dispatchEvent(new KeyboardEvent(action, {
    code,
    key: code.startsWith('Key') ? code.slice(3).toLowerCase() : code,
    bubbles: true,
    cancelable: true
  }));
}

document.querySelectorAll('[data-touch-control]').forEach(button => {
  const control = button.dataset.touchControl;
  const press = event => {
    event.preventDefault();
    button.setPointerCapture?.(event.pointerId);
    sendTouchInput(control, 'keydown');
    button.classList.add('pressed');
  };
  const release = event => {
    event.preventDefault();
    if (!button.classList.contains('pressed')) return;
    sendTouchInput(control, 'keyup');
    button.classList.remove('pressed');
  };
  button.addEventListener('pointerdown', press);
  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
  button.addEventListener('lostpointercapture', () => {
    if (button.classList.contains('pressed')) {
      sendTouchInput(control, 'keyup');
      button.classList.remove('pressed');
    }
  });
});

const gameViewport = document.querySelector('#gameViewport');
const fullscreenButton = document.querySelector('#fullscreenGame');
fullscreenButton.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement === gameViewport) {
      await document.exitFullscreen();
      return;
    }
    if (gameViewport.classList.contains('mobile-fullscreen')) {
      gameViewport.classList.remove('mobile-fullscreen');
      fullscreenButton.textContent = 'Fullscreen game';
      return;
    }
    if (gameViewport.requestFullscreen) {
      await gameViewport.requestFullscreen();
    } else {
      gameViewport.classList.add('mobile-fullscreen');
      fullscreenButton.textContent = 'Exit fullscreen';
    }
  } catch (error) {
    // iOS and some embedded browsers do not allow element fullscreen.
    gameViewport.classList.add('mobile-fullscreen');
    fullscreenButton.textContent = 'Exit fullscreen';
    console.warn('Using CSS fullscreen fallback:', error);
  }
});
document.addEventListener('fullscreenchange', () => {
  fullscreenButton.textContent = document.fullscreenElement === gameViewport
    ? 'Exit fullscreen'
    : 'Fullscreen game';
});

renderKeyboardMappings();

function renderGamepadMappings() {
  gamepadMappings.innerHTML = Object.entries(controllerControls.buttons).map(([control, buttonIndex]) => `
    <label class="mapping-row">
      <span>${controlLabels[control]}</span>
      <select data-pad-control="${control}">
        ${Array.from({length: 32}, (_, index) => `<option value="${index}" ${index === buttonIndex ? "selected" : ""}>Button ${index}</option>`).join("")}
      </select>
    </label>
  `).join("");

  gamepadMappings.querySelectorAll("[data-pad-control]").forEach(select => {
    select.addEventListener("change", () => {
      controllerControls.buttons[select.dataset.padControl] = Number(select.value);
      applyControllerControls();
    });
  });
}

function applyControllerControls() {
  if (!emulator) {
    controllerStatus.textContent = "Settings saved for the next ROM session.";
    return;
  }
  emulator.setControls({
    keys: { ...controllerControls.keys },
    buttons: { ...controllerControls.buttons }
  });
  controllerStatus.textContent = "Controller settings applied.";
}

function refreshGamepads() {
  const pads = Array.from(navigator.getGamepads ? navigator.getGamepads() : []).filter(Boolean);
  document.querySelector("#controllerCount").textContent = `${pads.length} CONNECTED`;

  if (!pads.length) {
    gamepadList.innerHTML = '<p class="empty-controller">No controllers detected. Connect one and press a button.</p>';
    return;
  }

  gamepadList.innerHTML = pads.map((pad, index) => `
    <div class="gamepad-item">
      <span class="gamepad-dot"></span>
      <div><strong>${pad.id || `Gamepad ${index + 1}`}</strong><small>Player ${index + 1} · Browser slot ${pad.index}</small></div>
    </div>
  `).join("");
}

renderKeyboardMappings();
renderGamepadMappings();
renderP2KeyboardMappings();
updateControllerPanels();
refreshGamepads();
window.addEventListener("gamepadconnected", refreshGamepads);
window.addEventListener("gamepaddisconnected", refreshGamepads);
setInterval(refreshGamepads, 1000);

document.querySelector("#romInput").addEventListener("change", async event => {
  const file = event.target.files[0];
  if (!file) return;

  const status = document.querySelector("#romStatus");

  try {
    status.textContent = "Starting SNES emulator...";

    const rom = new Uint8Array(await file.arrayBuffer());

    emulator = await new Snes9xSDK()
      .assets({ rom })
      .storage({ namespace: "arcade" })
      .mount(document.querySelector("#stage"))
      .start();

    applyControllerControls();
    status.textContent = `Running: ${file.name}`;
    startHostVideoStream();
  } catch (error) {
    console.error(error);
    status.textContent = `Error: ${error.message}`;
  }
});
window.addEventListener("keydown", event => {
  if (!emulator) return;

  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) {
    event.preventDefault();
  }
}, { passive: false });
