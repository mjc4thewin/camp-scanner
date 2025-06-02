const twilio = require("twilio")
const config = require("./config")

// Twilio setup
const twilioClient =
  config.TWILIO_SID && config.TWILIO_AUTH
    ? twilio(config.TWILIO_SID, config.TWILIO_AUTH)
    : null

/**
 * Notify via SMS if there are available dates for a site.
 * @param {Object} param0
 * @param {string} param0.siteId
 * @param {string} param0.site
 * @param {string} param0.loop
 * @param {string[]} param0.dates - Array of available date strings
 * @param {string} param0.url
 */
async function notify({ siteId, site, loop, dates, url }) {
  if (!twilioClient || !config.NOTIFY_PHONE || !config.TWILIO_FROM) return
  if (!dates || dates.length === 0) return

  const text = `Campsite Available!\nSite: ${site} (${loop})\nDates: ${dates.join(
    ", "
  )}\nReserve: ${url}`

  await twilioClient.messages.create({
    body: text,
    from: config.TWILIO_FROM,
    to: config.NOTIFY_PHONE,
  })
}

module.exports = { notify }
