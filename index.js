
// index.js
// Replit-ready example: authenticate with Microsoft/Xbox/Minecraft and connect to Bedrock server.
// IMPORTANT: This example uses prismarine-auth for auth and bedrock-protocol to connect.
// You must follow the printed instructions to perform the device-code login in your browser.

const { Authflow } = require('prismarine-auth');
const bedrock = require('bedrock-protocol');
require('dotenv').config();
const fs = require('fs');
const path = require('path');

const MC_HOST = process.env.MC_HOST || 'localhost';
const MC_PORT = parseInt(process.env.MC_PORT || '19132', 10);
const USER_ID = process.env.MC_USERNAME || 'replit_bot';
const CACHE_DIR = process.env.CACHE_DIR || './cache';

async function authenticate() {
  // Create an authflow instance that will cache tokens under CACHE_DIR/USER_ID
  const flow = new Authflow(USER_ID, CACHE_DIR);
  console.log('Starting authentication (device code flow if needed). If a browser URL/code is shown, open it and sign in with your Microsoft account.');
  try {
    // Get a Minecraft Bedrock token (this will prompt the user if needed)
    const bedrockToken = await flow.getMinecraftBedrockToken({ fetchProfile: true });
    console.log('Auth successful. Minecraft username:', bedrockToken.profile && bedrockToken.profile.name);
    // bedrockToken.mcToken is the Minecraft services token (prefixed with "MCToken ")
    return bedrockToken;
  } catch (e) {
    console.error('Authentication failed:', e);
    throw e;
  }
}

async function connectToBedrock(bedrockToken) {
  // bedrock-protocol expects an 'xbox' auth structure with userHash and xsts token.
  // prismarine-auth caches Xbox/XSTS tokens internally; however for bedrock-protocol we can use 'acs' token from prismarine-auth.
  // Simpler: bedrock-protocol supports 'offline' or 'microsoft' for auth. We'll pass 'microsoft' and allow bedrock-protocol to prompt
  // However on headless Replit the prompt may not show — we rely on prismarine-auth to have produced tokens in cache.
  // We'll try a direct connect in 'offline' if Microsoft auth isn't usable.
  console.log(`Connecting to ${MC_HOST}:${MC_PORT} ...`);
  const client = bedrock.createClient({
    host: MC_HOST,
    port: MC_PORT,
    // protocolVersion may auto-detect; but you can force with protocolVersion: 565 for some 1.21.x builds
    // username: bedrockToken.profile ? bedrockToken.profile.name : 'Bot',
    // auth: 'microsoft' // bedrock-protocol supports auth:'microsoft' (it will look for tokens)
    // If the server requires Xbox auth, ensure the cache contains the necessary tokens.
  });

  client.on('connect', () => {
    console.log('Connected at protocol version:', client.protocolVersion);
  });

  client.on('join', () => {
    console.log('Successfully joined the world.');
  });

  client.on('disconnect', (packet) => {
    console.log('Disconnected:', packet);
  });

  client.on('error', (err) => {
    console.error('Connection error:', err);
  });

  client.on('text', (packet) => {
    console.log(`[CHAT] ${packet.message}`);
  });

  // Keep the process alive
}

(async () => {
  try {
    const token = await authenticate();
    await connectToBedrock(token);
  } catch (e) {
    console.error('Fatal error:', e);
    process.exit(1);
  }
})();
