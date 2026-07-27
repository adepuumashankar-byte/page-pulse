# Page Pulse

Page Pulse is a web-based website auditing tool that analyzes a webpage and provides key SEO, accessibility, and content quality metrics. Users simply enter a URL, and the application generates a report containing page title, meta description, heading structure, image accessibility, response time, content statistics, and an overall health score.

---

## Features

- Website SEO analysis
- Response time measurement
- Title and meta description extraction
- H1 heading analysis
- Image ALT attribute validation
- Word count analysis
- Canonical URL detection
- Website health score
- User-friendly interface
- Error handling for invalid or unreachable websites

---

## Tech Stack

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS

### Backend

- Node.js
- Express.js

### Libraries

- Axios
- Cheerio
- Vitest

---

## Installation

Clone the repository

```bash
git clone https://github.com/satyamrajput01/page-pulse.git
```

Navigate into the project

```bash
cd page-pulse
```

Install dependencies

```bash
npm install
```

Run locally

```bash
npm run dev
```

Application runs at

```
http://localhost:3000
```

---

## API Contract

### Analyze Website

**Endpoint**

```
POST /api/analyze
```

**Request**

```json
{
  "url": "https://example.com"
}
```

**Success Response**

```json
{
  "status": 200,
  "title": "Example Domain",
  "metaDescription": "...",
  "responseTime": "210 ms",
  "wordCount": 450,
  "healthScore": 95
}
```

**Error Response**

```json
{
  "error": "Invalid URL",
  "status": 400
}
```

---

## Tests

The project contains automated tests using Vitest covering:

- Successful website analysis
- Invalid domain handling
- Non-HTML response handling

Run tests

```bash
npm test
```

---

# Design Decisions

### 1. Server-side HTML Parsing

HTML parsing is performed on the backend using Cheerio rather than in the browser. This avoids CORS limitations, provides consistent parsing behaviour, and keeps the client lightweight.

---

### 2. Website Health Score

Instead of displaying only raw metrics, the application calculates a health score using multiple SEO and accessibility indicators. This gives users a quick summary while still allowing them to inspect individual metrics.

---

### 3. Robust Error Handling

Different network failures such as DNS errors, SSL issues, timeouts, and unreachable servers are handled separately. This provides users with clear, actionable error messages instead of generic failures.

---

## Future Improvements

Given more development time, I would add:

- Lighthouse integration
- PDF report generation
- Historical audit tracking
- Performance trend graphs
- Authentication and saved reports

---

## Live Demo

Live Application:

https://page-pulse-uhc0.onrender.com

GitHub Repository:

https://github.com/satyamrajput01/page-pulse

---

Built for Digital Heroes Training Task.
