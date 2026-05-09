# 🗺 Bangalore Pincode Explorer

A full-stack web app to look up Bangalore pincodes ↔ area names, with fuzzy area search and locality tags.

**Live demo:** _deploy and add link here_

---

## Features

- **Pincode → Area**: enter a 6-digit pincode, get area name, district, taluk, and all localities covered
- **Area → Pincode**: search by area or locality name (fuzzy substring match), get all matching pincodes
- 92 curated Bangalore pincodes with locality data
- Quick-pick chips for common searches
- Click any area result to drill into its full pincode details
- Fully responsive, dark mode support

## Tech Stack

| Layer    | Technology           |
|----------|----------------------|
| Backend  | Node.js + Express    |
| Data     | JSON (bundled)       |
| Frontend | Vanilla HTML/CSS/JS  |

## Project Structure

```
bangalore-pincode-explorer/
├── server/
│   ├── index.js          # Express API server
│   ├── package.json
│   └── data/
│       └── pincodes.json # Pincode dataset (92 entries)
├── client/
│   └── index.html        # Single-page frontend
└── README.md
```

## Quick Start

### 1. Install & run the backend

```bash
cd server
npm install
npm start
# Server starts at http://localhost:3001
```

### 2. Open the frontend

The backend serves the frontend automatically — just visit:

```
http://localhost:3001
```

Or open `client/index.html` directly in your browser (searches will hit the API at port 3001).

---

## API Reference

### `GET /api/pincode/:code`

Look up an area by pincode.

```
GET /api/pincode/560030
```

**Response:**
```json
{
  "pincode": "560030",
  "area": "Koramangala",
  "district": "Bangalore Urban",
  "taluk": "Bangalore South",
  "localities": ["Koramangala", "Sony World Junction", "6th Block"]
}
```

**Errors:** `400` (invalid format) · `404` (not found)

---

### `GET /api/area?q=<name>`

Search pincodes by area or locality name (substring, case-insensitive).

```
GET /api/area?q=whitefield
```

**Response:**
```json
{
  "query": "whitefield",
  "count": 2,
  "results": [
    {
      "pincode": "560050",
      "area": "Whitefield",
      "district": "Bangalore Urban",
      "taluk": "Bangalore East",
      "localities": ["Whitefield", "ITPL", "Kadugodi", "Varthur"]
    }
  ]
}
```

**Errors:** `400` (missing query) · `404` (no matches)

---

### `GET /api/all`

Returns all pincodes in the dataset.

---

## Deployment

### Free deployment (Render + GitHub Pages)

1. Push this repo to GitHub
2. Deploy `server/` to [Render](https://render.com) as a Web Service (`npm start`)
3. Set the `BASE` URL in `client/index.html` to your Render URL
4. Deploy `client/` to GitHub Pages or Vercel

### Environment variables

| Variable | Default | Description         |
|----------|---------|---------------------|
| `PORT`   | `3001`  | API server port     |

---

## Extending the Dataset

The dataset lives in `server/data/pincodes.json`. Each entry follows this schema:

```json
"560001": {
  "area": "Bangalore GPO",
  "district": "Bangalore Urban",
  "taluk": "Bangalore North",
  "localities": ["Cubbon Park", "MG Road", "Commercial Street"]
}
```

Add more pincodes from [India Post](https://www.indiapost.gov.in) or the [Delhivery pincode API](https://api.delhivery.com).

---

## v2 Ideas

- [ ] Map view (Leaflet.js choropleth)
- [ ] Search history (localStorage)
- [ ] Bulk lookup (CSV upload)
- [ ] Autocomplete suggestions as you type
- [ ] Export results as CSV/JSON

---

## License

MIT
