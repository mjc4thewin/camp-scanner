require("dotenv").config()

module.exports = {
  SITE_IDS: process.env.SITE_IDS
    ? process.env.SITE_IDS.split(",").map((s) => s.trim())
    : [],
  NOTIFY_PHONE: process.env.NOTIFY_PHONE,
  TWILIO_SID: process.env.TWILIO_SID,
  TWILIO_AUTH: process.env.TWILIO_AUTH,
  TWILIO_FROM: process.env.TWILIO_FROM,
  EMAIL_ENABLED: process.env.EMAIL_ENABLED === "true",
  EMAIL_HOST: process.env.EMAIL_HOST,
  EMAIL_PORT: process.env.EMAIL_PORT,
  EMAIL_SECURE: process.env.EMAIL_SECURE === "true",
  EMAIL_USER: process.env.EMAIL_USER,
  EMAIL_PASS: process.env.EMAIL_PASS,
  EMAIL_FROM: process.env.EMAIL_FROM,
  EMAIL_TO: process.env.EMAIL_TO,
}
