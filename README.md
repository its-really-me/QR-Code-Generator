# QR Code Generator

A React web application that generates QR codes from any URL. Optionally embed a custom logo in the center, and configure dot styles, corner styles, and colors.

## Features

- Optional logo upload embedded in the center of the QR code
- Three dot styles: Squares, Dots, Rounded
- Three corner styles: Square, Dots, Digits
- Four color options: Black, Grey, Magenta, Blue
- Multi-language UI: English, German, Greek, Hungarian, Polish
- Download as PNG
- Dockerized, deployable to Google Cloud Run

## Requirements

- Node.js 20+
- npm 9+

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Production Build

```bash
npm run build
npm start
```

The Express server serves the built React app from `dist/`.

## Docker

```bash
docker build -t qr-generator .
docker run -p 3000:3000 qr-generator
```

## Deploy to Google Cloud Run

```bash
gcloud builds submit --tag gcr.io/<PROJECT_ID>/qr-generator
gcloud run deploy qr-generator \
  --image gcr.io/<PROJECT_ID>/qr-generator \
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
        └── /*              →  serves React SPA from dist/
```

## License

MIT — see [LICENSE.md](LICENSE.md).
