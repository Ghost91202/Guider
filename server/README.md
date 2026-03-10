# Server

This folder contains the backend for the application.

Run the server (development):

```bash
cd server
npm install
npm run dev
```

Run the server (production):

```bash
cd server
npm install --production
npm start
```

Notes:

- The backend no longer auto-starts the frontend; run the client from `client/` separately.
- Provide `MONGODB_URI` in `.env` when running the server.
- Dev script watches `src/` and runs `src/server.js`.
- If `MONGODB_URI` is not provided, the server will attempt to connect to a local MongoDB at `mongodb://127.0.0.1:27017/guider`.
  Install and run MongoDB locally for development (Homebrew on macOS):

```bash
brew tap mongodb/brew
brew install mongodb-community@6.0
brew services start mongodb-community@6.0
```

Or run a quick MongoDB instance with Docker:

```bash
docker run -d -p 27017:27017 --name guider-mongo mongo:6.0
```
