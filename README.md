# DT QR Code Generator

A React web application that generates Deutsche Telekom style QR codes from any URL. The QR code embeds the official Telekom T logo in the center and supports configurable dot styles, corner styles, and colors.

## Features

- Telekom T logo embedded in the center of every QR code
- Three dot styles: Squares, Dots, Rounded
- Three corner styles: Square, Dots, Digits
- Four color options: Black, Grey, Magenta, Blue
- Multi-language UI: English, German, Greek, Hungarian, Polish
- Download as PNG (`t-<url>.png`)
- Dockerized, deployable to Google Cloud Run

## Requirements

- Node.js 20+
- npm 9+

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The Vite dev server automatically proxies the Telekom logo via its plugin middleware.

## Production Build

```bash
npm run build
npm start
```

The Express server serves the built React app from `dist/` and proxies the Telekom logo at `/api/logo`.

## Docker

```bash
docker build -t dt-qr-generator .
docker run -p 3000:3000 dt-qr-generator
```

## Deploy to Google Cloud Run

```bash
gcloud builds submit --tag gcr.io/<PROJECT_ID>/dt-qr-generator
gcloud run deploy dt-qr-generator \
  --image gcr.io/<PROJECT_ID>/dt-qr-generator \
  --platform managed \
  --region europe-west1 \
  --allow-unauthenticated
```

## Architecture

```
Client (Browser)
  └── React app (client-side rendering)
        ├── qr-code-styling  →  canvas-based QR generation
        └── react-i18next    →  language switching

Server (Node.js / Cloud Run)
  └── Express
        ├── GET /api/logo   →  proxies Telekom logo (avoids CORS on canvas)
        └── /*              →  serves React SPA from dist/
```

## License

MIT — see [LICENSE.md](LICENSE.md).
