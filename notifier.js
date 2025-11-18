const twilio = require("twilio")
const nodemailer = require("nodemailer")
const config = require("./config")

// Twilio setup
const twilioClient =
  config.TWILIO_SID && config.TWILIO_AUTH
    ? twilio(config.TWILIO_SID, config.TWILIO_AUTH)
    : null

// Nodemailer setup
const emailTransporter =
  config.EMAIL_ENABLED &&
  config.EMAIL_HOST &&
  config.EMAIL_USER &&
  config.EMAIL_PASS
    ? nodemailer.createTransport({
        host: config.EMAIL_HOST,
        port: config.EMAIL_PORT || 587,
        secure: config.EMAIL_SECURE || false,
        auth: {
          user: config.EMAIL_USER,
          pass: config.EMAIL_PASS,
        },
      })
    : null

/**
 * Notify via SMS and/or email if there are available dates for a site.
 * @param {Object} param0
 * @param {string} param0.siteId
 * @param {string} param0.site
 * @param {string} param0.loop
 * @param {string[]} param0.dates - Array of available date strings
 * @param {string} param0.url
 */
async function notify({ siteId, site, loop, dates, url }) {
  if (!dates || dates.length === 0) return

  const text = `Campsite Available!\nSite: ${site} (${loop})\nDates: ${dates.join(
    ", "
  )}\nReserve: ${url}`

  // Send SMS if configured
  if (twilioClient && config.NOTIFY_PHONE && config.TWILIO_FROM) {
    await twilioClient.messages.create({
      body: text,
      from: config.TWILIO_FROM,
      to: config.NOTIFY_PHONE,
    })
  }

  // Send email if configured
  if (emailTransporter && config.EMAIL_FROM && config.EMAIL_TO) {
    await emailTransporter.sendMail({
      from: config.EMAIL_FROM,
      to: config.EMAIL_TO,
      subject: `Campsite Available: ${site}`,
      text: text,
      html: `
        <h2>Campsite Available!</h2>
        <p><strong>Site:</strong> ${site} (${loop})</p>
        <p><strong>Dates:</strong> ${dates.join(", ")}</p>
        <p><strong>Reserve:</strong> <a href="${url}">${url}</a></p>
      `,
    })
  }
}

module.exports = { notify }
