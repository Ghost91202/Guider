# Client

This folder contains the React frontend for Guider.

## Setup

```bash
cd client
npm install
# tailwind will build on postinstall
```

## Development

```bash
npm start
```

## Tailwind

Tailwind CSS is used for styling. The `postinstall` script builds the Tailwind output.
Ensure you have Node >= 14 and run:

```bash
npm install tailwindcss postcss autoprefixer
npx tailwindcss init
```

The configuration file is `tailwind.config.js` and the input file is `src/index.css`.

## Build

```bash
npm run build
```

The app is then ready to serve with any static host.
