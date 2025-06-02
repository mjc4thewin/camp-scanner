const express = require("express")
const cron = require("node-cron")
const axios = require("axios")
const config = require("./config")
const notifier = require("./notifier")
const { createClient } = require("redis")

const app = express()
const PORT = process.env.PORT || 3000

// Redis setup
const redisUrl =
  process.env.REDISCLOUD_URL ||
  process.env.REDIS_URL ||
  "redis://localhost:6379"
const redisClient = createClient({ url: redisUrl })
redisClient.connect()

// Health check endpoint
app.get("/", (req, res) => {
  res.send("Campsite availability checker is running.")
})

async function checkSite(siteId) {
  try {
    console.log("Checking availability for site ", siteId)
    const url = `https://www.recreation.gov/api/camps/availability/campsite/${siteId}/all`
    const { data } = await axios.get(url)
    const availabilities = data.availability.availabilities
    const site = data.availability.site
    const loop = data.availability.loop
    const availableDates = []
    for (const [date, status] of Object.entries(availabilities)) {
      if (status === "Available") {
        const key = `${siteId}:${date}`
        const alreadyNotified = await redisClient.get(key)
        if (!alreadyNotified) {
          await redisClient.set(key, "1")
          availableDates.push(date)
        }
      }
    }
    if (availableDates.length > 0) {
      console.log("Updates found on availbility of site ", siteId)
      await notifier.notify({
        siteId,
        site,
        loop,
        dates: availableDates,
        url: `https://www.recreation.gov/campsiteDetails.do?contractCode=NRSO&siteId=${siteId}`,
      })
      console.log(
        `Notified for site ${siteId} on dates: ${availableDates.join(", ")}`
      )
    } else {
      console.log("No updates found on availbility of site ", siteId)
    }
  } catch (err) {
    console.error(`Error checking site ${siteId}:`, err.message)
  }
}

async function checkAllSites() {
  for (const siteId of config.SITE_IDS) {
    await checkSite(siteId)
  }
}

// Run every 5 minutes
cron.schedule("*/5 * * * *", checkAllSites)

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
  checkAllSites() // Initial check on startup
})
