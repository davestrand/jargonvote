# Jargon Vote

A web application for voting on the least favorite corporate jargon. Users can create entries, describe why they're annoying, and vote on them using upvotes and downvotes.

## Features

- Create new jargon entries with descriptions
- Vote on entries (one vote per user, per entry)
- See sorted list of entries by vote score
- Track vote counts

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
