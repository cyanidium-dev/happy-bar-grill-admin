/**
 * Seed the menu page banner singleton from the frontend placeholder image.
 *
 * Usage:
 *   SANITY_AUTH_TOKEN=... node scripts/seed-menu-banner.mjs
 */
import {createClient} from '@sanity/client'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {homedir} from 'node:os'
import {join} from 'node:path'

const PROJECT_ID = 'hujxmbmy'
const DATASET = 'production'
const API_VERSION = '2025-01-01'
const DOCUMENT_ID = 'menuPageBanner'

/** Same Unsplash photo as happy-bar-grill-frontend `getMenuBanner()`. */
const BANNER_IMAGE_URL =
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80'

const ALT = {
  uk: 'Акційна пропозиція Happy Bar & Grill Paradise',
  ru: 'Акционное предложение Happy Bar & Grill Paradise',
}

function resolveToken() {
  if (process.env.SANITY_AUTH_TOKEN) return process.env.SANITY_AUTH_TOKEN
  try {
    const config = JSON.parse(readFileSync(join(homedir(), '.config/sanity/config.json'), 'utf8'))
    if (config.authToken) return config.authToken
  } catch {
    // ignore
  }
  throw new Error('Missing SANITY_AUTH_TOKEN (or logged-in Sanity CLI token)')
}

function assetCacheKey(url) {
  return createHash('sha1').update(url).digest('hex').slice(0, 16)
}

async function downloadImage(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Failed to download ${url}: ${res.status}`)
  const contentType = res.headers.get('content-type') || 'image/jpeg'
  const buffer = Buffer.from(await res.arrayBuffer())
  const ext = contentType.includes('png') ? 'png' : contentType.includes('webp') ? 'webp' : 'jpg'
  return {buffer, contentType, ext}
}

async function uploadImage(client, url, filenamePrefix) {
  const key = assetCacheKey(url)
  const sourceId = `frontend-mock-${key}`
  const existing = await client.fetch(
    `*[_type == "sanity.imageAsset" && source.id == $sourceId][0]._id`,
    {sourceId},
  )
  if (existing) {
    console.log(`  reuse asset ${existing}`)
    return existing
  }

  const {buffer, contentType, ext} = await downloadImage(url)
  const asset = await client.assets.upload('image', buffer, {
    filename: `${filenamePrefix}-${key}.${ext}`,
    contentType,
    source: {
      id: sourceId,
      name: 'happy-bar-grill-frontend mock',
      url,
    },
  })
  console.log(`  uploaded ${asset._id}`)
  return asset._id
}

async function main() {
  const client = createClient({
    projectId: PROJECT_ID,
    dataset: DATASET,
    apiVersion: API_VERSION,
    token: resolveToken(),
    useCdn: false,
  })

  console.log('Uploading menu banner image…')
  const assetId = await uploadImage(client, BANNER_IMAGE_URL, 'menu-page-banner')

  const imageField = {
    _type: 'image',
    alt: ALT,
    asset: {_type: 'reference', _ref: assetId},
  }

  console.log(`Creating/updating singleton ${DOCUMENT_ID}…`)
  await client.createOrReplace({
    _id: DOCUMENT_ID,
    _type: 'menuPageBanner',
    imageDesktop: imageField,
    imageMobile: imageField,
  })

  console.log('Done: menu page banner seeded')
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
