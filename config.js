require("dotenv").config()

module.exports = {
  SITE_IDS: process.env.SITE_IDS
    ? process.env.SITE_IDS.split(",").map((s) => s.trim())
    : [],
  NOTIFY_PHONE: process.env.NOTIFY_PHONE,
  TWILIO_SID: process.env.TWILIO_SID,
  TWILIO_AUTH: process.env.TWILIO_AUTH,
  TWILIO_FROM: process.env.TWILIO_FROM,
}
