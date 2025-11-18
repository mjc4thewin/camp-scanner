# Camp Scanner FREE (Thanks Cursor!)

A Node.js app to monitor campsite availability and send SMS notifications. Deployable to Heroku free tier, with Redis for persistent notification tracking.

## Features

- Configurable list of campsite IDs to watch
- Checks every 5 minutes for availability
- Sends SMS when a site becomes available (optional)
- Sends email when a site becomes available (optional)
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
- `TWILIO_SID`/`TWILIO_AUTH`/`TWILIO_FROM`: Twilio SMS credentials (optional)
- `EMAIL_ENABLED`: Set to `true` to enable email notifications (optional)
- `EMAIL_HOST`: SMTP server host (e.g. smtp.gmail.com) (required if EMAIL_ENABLED)
- `EMAIL_PORT`: SMTP server port (default: 587) (optional)
- `EMAIL_SECURE`: Set to `true` for TLS/SSL (default: false) (optional)
- `EMAIL_USER`: SMTP username/email (required if EMAIL_ENABLED)
- `EMAIL_PASS`: SMTP password or app-specific password (required if EMAIL_ENABLED)
- `EMAIL_FROM`: Email address to send from (required if EMAIL_ENABLED)
- `EMAIL_TO`: Email address to send to (required if EMAIL_ENABLED)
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

- The app uses Redis to persist notification history, so you won't get duplicate SMS/email for the same site/date even after restarts or redeploys.
- For local development, make sure Docker Desktop is running and Redis is started with `docker compose up -d`.
- For Twilio SMS, you need a free or paid account and a verified sending number.
- For email notifications, you can use any SMTP server (Gmail, SendGrid, Mailgun, etc.).
  - For Gmail, you'll need to use an [app-specific password](https://support.google.com/accounts/answer/185833).
  - Example Gmail config: `EMAIL_HOST=smtp.gmail.com`, `EMAIL_PORT=587`, `EMAIL_SECURE=false`
- Both SMS and email notifications are optional and can be enabled independently or together.

## License

MIT
