# Jargon Vote

A web application for rating the least favorite corporate jargon. Users add phrases, describe why they're annoying, and rate each one on the Cringe Meter.

## Features
- Add jargon phrases with an optional description
- Rate your phrase as you add it (optional) so it lands in the right spot right away
- Rate each phrase on the 1 to 5 Cringe Meter: 🙂 Mild, 😬 Awkward, 😣 Painful, 🤢 Nauseating, 💀 Unbearable
- Change your rating any time; each person has one rating per phrase
- Phrases are ranked by average rating, most cringe first
- Edit or delete the phrases you added
- Get credit: set a display name once (when adding your first phrase or under ⚙️ in the header) and it shows on all your phrases. Change it any time; leave it blank to show the part of your email before the @. Names are unique.

## Running Locally

### Prerequisites

- Node.js 24.22+
- npm

### Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Apply database migrations:
   ```bash
   void db migrate
   ```

3. Load sample data (optional):
   ```bash
   void db seed
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:5173` (or the port shown in the terminal).

### Authentication

The app runs behind **Cloudflare Access**, which provides single sign-in. When running locally, set the `DEV_USER_EMAIL` environment variable in `.env` to test as a specific user.

## Development

- `npm run test` - Run unit tests
- `npm run typecheck` - Run TypeScript type checking
- `npm run build` - Build for production
- `just check` - Run tests, typecheck, and build

## Deployment

The app is deployed to ASU's Void platform. See `justfile` for deployment commands.
