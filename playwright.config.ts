import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:43924'
const production = process.env.LUNAR_TEST_PRODUCTION === '1'

export default defineConfig({
  testDir: './tests',
  workers: 1,
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL || undefined
  },
  webServer: {
    command: 'pnpm run build && pnpm run start --hostname 127.0.0.1 --port 43924',
    url: baseURL,
    reuseExistingServer: false,
    timeout: 180_000,
    env: {
      SITE_MODE: production ? 'production' : '',
      SITE_ORIGIN: production ? 'https://lunar.example' : '',
      APARTMENT_WHATSAPP_RECIPIENT: '',
      VERCEL: '',
      VERCEL_ENV: '',
      VERCEL_TARGET_ENV: ''
    }
  }
})
