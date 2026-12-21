// Yerel Chrome ile sayfa ekran görüntüsü alır: node scripts/screenshot.mjs <url> <çıktı.png> [genişlik] [tam-sayfa]
import { chromium } from 'playwright-core'

const [url, out, width = '1040', full = '0'] = process.argv.slice(2)
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const page = await browser.newPage({ viewport: { width: Number(width), height: 900 } })
const errors = []
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
page.on('console', (m) => { if (m.type() === 'error' || (process.env.WARN && m.type() === 'warning')) errors.push(`${m.type()}: ${m.text().slice(0, 240)}`) })
await page.goto(url, { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
await page.screenshot({ path: out, fullPage: full === '1' })
if (errors.length) console.log(errors.slice(0, 15).join('\n'))
await browser.close()
