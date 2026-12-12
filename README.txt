CHESS — ZENVIX STUDIO
=====================

A responsive, vanilla HTML/CSS/JavaScript chess web app designed for SPCK Editor and static HTTPS hosting.

FUNCTIONS
- Legal chess rules powered by chess.js: castling, en passant, promotion, check, checkmate and draw detection.
- Play against the built-in chess AI. The computer move search runs locally in the browser; it does not require Stockfish or an account.
- Three AI difficulty settings groups (Beginner, Club, Advanced, Expert) using different search depth/choice behavior.
- Online 1-vs-1 private rooms through Firebase Realtime Database. The room creator plays White; the joining player plays Black. The app synchronizes FEN and PGN and enforces whose turn it is in the client.
- Firebase Email/Password authentication, player profile, game history and community leaderboard.
- Puzzle, lesson, PGN/FEN analysis screens, Uzbek/English/Russian labels, responsive mobile layout.

SETUP
1. In Firebase Console, enable Authentication > Email/Password.
2. Open Realtime Database > Rules and paste the contents of database.rules.json, then publish.
3. Check firebase-config.js contains your project's web configuration. Do not add Admin SDK keys or service-account credentials to frontend files.
4. Open the folder in SPCK Editor and run its preview server, or deploy to HTTPS (for example GitHub Pages). Do not open index.html directly as file:// because ES modules may be blocked.

ONLINE 1-VS-1
1. Both players create an account and sign in.
2. Player 1 opens Play > Online > Create private game and shares the 8-character room code.
3. Player 2 enters the same code and joins. Host plays White; guest plays Black.
4. Both players need a stable internet connection and access to the same Firebase project.

IMPORTANT LIMITATIONS
- Online games are real-time client-synchronized friend games, not a full Chess.com competitive infrastructure. The frontend enforces legal moves and turn order, but a determined user can tamper with browser code or submit altered game state. For public rated play, use a trusted backend (Cloud Functions or server) to validate every move and result.
- The displayed profile rating is a basic client-side estimate, not an official Elo calculation. Do not use it for prizes or formal competition.
- Leaderboard and history require Firebase Database Rules and Authentication to be configured correctly.
- Stockfish is loaded only for the optional analysis screen from a CDN. Computer play uses the built-in local engine and does not depend on Stockfish.
- CDN modules and Firebase require internet access.

FILES
index.html | style.css | app.js | firebase-config.js | database.rules.json | manifest.json | assets/favicon.svg
