# Camp Scanner FREE (Thanks Cursor!)

A Node.js app to monitor campsite availability and send SMS notifications. Deployable to Heroku free tier, with Redis for persistent notification tracking.

## Features

- Configurable list of campsite IDs to watch
- Checks every 5 minutes for availability
- Sends SMS when a site becomes available (no email)
- Uses Redis to avoid duplicate notifications, even across restarts
- Easy Heroku deployment

## Setup

1. Clone this repo
2. Copy `.env.example` to `.env` and fill in your config
3. Install dependencies:
   ```
   npm install
   ```
4. **Start Redis for local development:**
   - Make sure you have [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed.
   - Start Redis with Docker Compose:
     ```
     docker compose up -d
     ```
5. Run locally:
   ```
   npm start
   ```

## Environment Variables

See `.env.example` for all required variables:

- `SITE_IDS`: Comma-separated list of campsite IDs
- `NOTIFY_PHONE`: Phone number to notify (E.164 format, e.g. +15555555555)
- `TWILIO_SID`/`TWILIO_AUTH`/`TWILIO_FROM`: Twilio SMS credentials
- `REDISCLOUD_URL` or `REDIS_URL`: Redis connection string (optional for local, set automatically by Heroku Redis/RedisCloud)

## Redis for Notification Tracking

- **Locally:**
  - The app connects to `redis://localhost:6379` by default (Docker container).
- **On Heroku:**
  - Add the free RedisCloud add-on:
    ```
    heroku addons:create rediscloud:30 -a your-app-name
    ```
  - Heroku will set the `REDISCLOUD_URL` config var automatically.
  - The app will use `REDISCLOUD_URL` or `REDIS_URL` if present.

## Deploy to Heroku

1. [Create a free Heroku account](https://signup.heroku.com/)
2. Install the [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli)
3. Create a new Heroku app:
   ```
   heroku create camp-scanner
   ```
4. Add RedisCloud:
   ```
   heroku addons:create rediscloud:30 -a camp-scanner
   ```
5. Set your environment variables on Heroku:
   ```
   heroku config:set SITE_IDS=67415,12345,67890 NOTIFY_PHONE=+15555555555 TWILIO_SID=your_twilio_sid TWILIO_AUTH=your_twilio_auth_token TWILIO_FROM=+15555555555 -a camp-scanner
   ```
6. Deploy:
   ```
   git push heroku main
   ```
7. Open your app:
   ```
   heroku open
   ```

## Notes

- The app uses Redis to persist notification history, so you won't get duplicate SMS for the same site/date even after restarts or redeploys.
- For local development, make sure Docker Desktop is running and Redis is started with `docker compose up -d`.
- For Twilio, you need a free or paid account and a verified sending number.

## License

MIT
