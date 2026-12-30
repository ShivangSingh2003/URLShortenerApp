# Linkly (frontend)

Angular client for Linkly, a URL shortener. The API lives in [URLShortener](https://github.com/ShivangSingh2003/URLShortener).

## Features

- Shorten an `http` or `https` URL and copy the result
- Register and sign in with email and password (JWT)
- View the links you created while signed in
- Per-link analytics: total clicks, referrers and clicks per day (UTC)
- Protected routes, and automatic logout when the session expires

## Tech stack

Angular 22 (standalone components, signals, lazy-loaded routes), Bootstrap 5, TypeScript.

## Getting started

### Prerequisites

- Node.js (a version supported by Angular 22) and npm
- The [backend API](https://github.com/ShivangSingh2003/URLShortener) running locally

### Run

```bash
git clone https://github.com/ShivangSingh2003/URLShortenerApp.git
cd URLShortenerApp
npm ci
npm start
```

Open http://localhost:4200.

### API address

Set the backend URL in `src/app/environment.ts`:

```ts
export const apiBaseUrl = 'https://localhost:44312';
```

Port `44312` is the backend's IIS Express profile. If you use `dotnet run`, change this to `https://localhost:7041`.

## Routes

| Route | Page |
| --- | --- |
| `/` | Landing page |
| `/shorten` | Create a short link |
| `/register`, `/login` | Account |
| `/my-urls` | Your links (sign-in required) |
| `/stats` | Look up analytics by short code (sign-in required) |
| `/stats/:shortCode` | Analytics for one link (owner only) |
| any other | Not found page |

## Authentication

The JWT is kept in `localStorage`. An HTTP interceptor adds it to API requests, except the `/api/auth/` endpoints. If a request with a token gets a 401, the app logs out, shows a "session expired" message and opens the login page. Client-side checks are for user experience only; the API enforces access.

## Project structure

```
src/app/
  core/       API services, HTTP interceptor, models
  features/   auth, shorten, stats, my-urls, not-found
  guards/     route protection
  layout/     navbar, footer, landing page
  shared/     copy button, error alert, loading spinner
```

## Tests

```bash
npm test
```

## Build

```bash
npm run build
```

The output is written to `dist/`.