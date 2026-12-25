import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'

// The Satoshi font is served from this website, so visitors never contact Fontshare.
// Its licence allows that, but not sharing the file in a public repository. So the file
// is not on GitHub: it is downloaded here once, before the website starts or is built.
const SOURCE = 'https://cdn.fontshare.com/wf/P2LQKHE6KA6ZP4AAGN72KDWMHH6ZH3TA/ZC32TK2P7FPS5GFTL46EU6KQJA24ZYDB/7AHDUZ4A7LFLVFUIFSARGIWCRQJHISQP.woff2'
const SHA256 = 'af02a72246f53ad49c44a591921edbd39ec8258a03d8cc2e0532aa1e497e85b4'
const FOLDER = new URL('../public/fonts/', import.meta.url)
const FILE = new URL('satoshi-500.woff2', FOLDER)

export async function getFont() {
  if (existsSync(FILE)) return

  const response = await fetch(SOURCE, { signal: AbortSignal.timeout(30000) })
  if (!response.ok) throw new Error(`Could not download the Satoshi font (${response.status})`)

  const data = new Uint8Array(await response.arrayBuffer())
  if (createHash('sha256').update(data).digest('hex') !== SHA256) {
    throw new Error('The downloaded Satoshi font is not the expected file')
  }

  await mkdir(FOLDER, { recursive: true })
  await writeFile(FILE, data)
}
