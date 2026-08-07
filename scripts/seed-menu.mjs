/**
 * Seed menu categories & dishes from happy-bar-grill-frontend mock data.
 * Images are downloaded from Unsplash URLs and uploaded to Sanity assets.
 *
 * Usage:
 *   SANITY_AUTH_TOKEN=... node scripts/seed-menu.mjs
 */
import {createClient} from '@sanity/client'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {homedir} from 'node:os'
import {join} from 'node:path'

const PROJECT_ID = 'hujxmbmy'
const DATASET = 'production'
const API_VERSION = '2025-01-01'

const CATEGORY_NAMES = {
  grill: 'Гриль та основні страви',
  burgers: 'Бургери та сендвічі',
  sushi: 'Суші та азійська кухня',
  salads: 'Салати та закуски',
  pizza: 'Піца та паста',
  drinks: 'Коктейлі та напої',
  desserts: 'Десерти',
}

/** @type {{key: string, slug: string, image: string}[]} */
const categories = [
  {
    key: 'grill',
    slug: 'grill-and-mains',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
  },
  {
    key: 'burgers',
    slug: 'burgers-and-sandwiches',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=800&q=80',
  },
  {
    key: 'sushi',
    slug: 'sushi-and-asian',
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80',
  },
  {
    key: 'salads',
    slug: 'salads-and-starters',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
  },
  {
    key: 'pizza',
    slug: 'pizza-and-pasta',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80',
  },
  {
    key: 'drinks',
    slug: 'cocktails-and-drinks',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80',
  },
  {
    key: 'desserts',
    slug: 'desserts',
    image: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=800&q=80',
  },
]

/** Full menu catalog + promo-only dishes from home.ts */
/** @type {Array<{slug: string, categorySlug: string, name: string, description: string, price: number, oldPrice?: number, weight: number, tag?: string, image: string}>} */
const dishes = [
  {
    slug: 'ribeye-steak',
    categorySlug: 'grill-and-mains',
    name: 'Стейк Рібай',
    description: 'Соковитий стейк на грилі з розмарином і морською сіллю.',
    price: 420,
    weight: 300,
    tag: 'bestseller',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=800&q=80',
  },
  {
    slug: 'bbq-pork-ribs',
    categorySlug: 'grill-and-mains',
    name: 'Свинячі ребра BBQ',
    description: 'Ніжні ребра в димному соусі BBQ, повільного приготування.',
    price: 380,
    weight: 450,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
  },
  {
    slug: 'grilled-chicken-fillet',
    categorySlug: 'grill-and-mains',
    name: 'Куряче філе на грилі',
    description: 'Мариноване куряче філе з овочами-гриль.',
    price: 240,
    weight: 320,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80',
  },
  {
    slug: 'grill-set-for-two',
    categorySlug: 'grill-and-mains',
    name: 'Гриль-сет для двох',
    description: "Асорті м'яса на грилі з овочами та соусами.",
    price: 690,
    oldPrice: 890,
    weight: 1200,
    tag: 'discount',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80',
  },
  {
    slug: 'happy-burger',
    categorySlug: 'burgers-and-sandwiches',
    name: 'Бургер Happy',
    description: 'Мармурова яловичина, чеддер, соус на грилі, свіжі овочі.',
    price: 260,
    weight: 380,
    tag: 'bestseller',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
  },
  {
    slug: 'classic-cheeseburger',
    categorySlug: 'burgers-and-sandwiches',
    name: 'Чізбургер Класик',
    description: 'Соковита котлета, подвійний чеддер, маринований огірок.',
    price: 220,
    weight: 340,
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=800&q=80',
  },
  {
    slug: 'club-sandwich',
    categorySlug: 'burgers-and-sandwiches',
    name: 'Клаб-сендвіч',
    description: 'Курка, бекон, яйце, томати й хрусткий тост у три шари.',
    price: 190,
    weight: 300,
    tag: 'new',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=800&q=80',
  },
  {
    slug: 'california-set',
    categorySlug: 'sushi-and-asian',
    name: 'Сет Каліфорнія',
    description: '32 роли з лососем, крабом та авокадо. Ідеально для компанії.',
    price: 540,
    weight: 900,
    tag: 'new',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80',
  },
  {
    slug: 'philadelphia-roll',
    categorySlug: 'sushi-and-asian',
    name: 'Філадельфія',
    description: 'Класичні роли з лососем і вершковим сиром.',
    price: 320,
    weight: 280,
    tag: 'bestseller',
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80',
  },
  {
    slug: 'wok-noodles-chicken',
    categorySlug: 'sushi-and-asian',
    name: 'Локшина WOK з куркою',
    description: 'Локшина у соусі теріякі з овочами й куркою.',
    price: 210,
    weight: 400,
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80',
  },
  {
    slug: 'caesar-chicken',
    categorySlug: 'salads-and-starters',
    name: 'Цезар з куркою',
    description: 'Хрустка романо, курка на грилі, пармезан, соус Цезар.',
    price: 210,
    weight: 280,
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=800&q=80',
  },
  {
    slug: 'greek-salad',
    categorySlug: 'salads-and-starters',
    name: 'Грецький салат',
    description: 'Свіжі овочі, фета, оливки та оливкова олія.',
    price: 180,
    weight: 260,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
  },
  {
    slug: 'cheese-platter',
    categorySlug: 'salads-and-starters',
    name: 'Сирна тарілка',
    description: 'Асорті сирів з медом, горіхами та виноградом.',
    price: 320,
    weight: 220,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
  },
  {
    slug: 'lunch-of-the-day',
    categorySlug: 'salads-and-starters',
    name: 'Ланч дня',
    description: 'Суп, основна страва та напій за спеціальною ціною.',
    price: 180,
    oldPrice: 240,
    weight: 550,
    tag: 'discount',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
  },
  {
    slug: 'margherita-pizza',
    categorySlug: 'pizza-and-pasta',
    name: 'Піца Маргарита',
    description: 'Томати, моцарела фіор ді латте, свіжий базилік.',
    price: 230,
    weight: 450,
    image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=800&q=80',
  },
  {
    slug: 'pasta-carbonara',
    categorySlug: 'pizza-and-pasta',
    name: 'Паста Карбонара',
    description: 'Спагеті, бекон, вершковий соус і пармезан.',
    price: 250,
    weight: 380,
    tag: 'bestseller',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80',
  },
  {
    slug: 'family-pizza-combo',
    categorySlug: 'pizza-and-pasta',
    name: 'Сімейне комбо піц',
    description: 'Дві великі піци на ваш вибір + напої у подарунок.',
    price: 450,
    oldPrice: 560,
    weight: 1600,
    tag: 'discount',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80',
  },
  {
    slug: 'aperol-spritz',
    categorySlug: 'cocktails-and-drinks',
    name: 'Апероль Шприц',
    description: 'Апероль, просекко, содова та часточка апельсина.',
    price: 180,
    weight: 300,
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80',
  },
  {
    slug: 'mojito',
    categorySlug: 'cocktails-and-drinks',
    name: 'Мохіто',
    description: "Лайм, мʼята, білий ром і содова з льодом.",
    price: 160,
    weight: 350,
    tag: 'new',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80',
  },
  {
    slug: 'homemade-lemonade',
    categorySlug: 'cocktails-and-drinks',
    name: 'Домашній лимонад',
    description: 'Освіжний лимонад на вибір: цитрус, ягоди чи мʼята.',
    price: 90,
    weight: 400,
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80',
  },
  {
    slug: 'tiramisu',
    categorySlug: 'desserts',
    name: 'Тірамісу',
    description: 'Класичний італійський десерт з маскарпоне та кавою.',
    price: 140,
    weight: 160,
    tag: 'new',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80',
  },
  {
    slug: 'new-york-cheesecake',
    categorySlug: 'desserts',
    name: 'Чізкейк Нью-Йорк',
    description: 'Ніжний вершковий чізкейк на пісочній основі.',
    price: 150,
    weight: 180,
    tag: 'bestseller',
    image: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=800&q=80',
  },
  {
    slug: 'chocolate-fondant',
    categorySlug: 'desserts',
    name: 'Шоколадний фондан',
    description: 'Теплий шоколадний кекс із рідкою серединкою.',
    price: 160,
    weight: 150,
    image: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=800&q=80',
  },
]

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
  const existing = await client.fetch(
    `*[_type == "sanity.imageAsset" && source.id == $sourceId][0]._id`,
    {sourceId: `frontend-mock-${key}`},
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
      id: `frontend-mock-${key}`,
      name: 'happy-bar-grill-frontend mock',
      url,
    },
  })
  console.log(`  uploaded ${asset._id}`)
  return asset._id
}

/** @param {string} text */
function localeString(text) {
  return {uk: text, ru: text}
}

function imageField(assetId, alt) {
  return {
    _type: 'image',
    alt: localeString(alt),
    asset: {_type: 'reference', _ref: assetId},
  }
}

async function main() {
  const client = createClient({
    projectId: PROJECT_ID,
    dataset: DATASET,
    apiVersion: API_VERSION,
    token: resolveToken(),
    useCdn: false,
  })

  console.log(`Seeding ${categories.length} categories and ${dishes.length} dishes…`)

  /** @type {Map<string, string>} */
  const categoryIds = new Map()

  for (let i = 0; i < categories.length; i++) {
    const cat = categories[i]
    const id = `menuCategory.${cat.slug}`
    console.log(`Category: ${cat.slug}`)
    const assetId = await uploadImage(client, cat.image, `category-${cat.slug}`)
    await client.createOrReplace({
      _id: id,
      _type: 'menuCategory',
      name: localeString(CATEGORY_NAMES[cat.key]),
      slug: {_type: 'slug', current: cat.slug},
      image: imageField(assetId, CATEGORY_NAMES[cat.key]),
      upsell: false,
      order: i + 1,
    })
    categoryIds.set(cat.slug, id)
    console.log(`  saved ${id}`)
  }

  for (let i = 0; i < dishes.length; i++) {
    const dish = dishes[i]
    const categoryId = categoryIds.get(dish.categorySlug)
    if (!categoryId) throw new Error(`Unknown category ${dish.categorySlug} for ${dish.slug}`)

    const id = `menuDish.${dish.slug}`
    console.log(`Dish: ${dish.slug}`)
    const assetId = await uploadImage(client, dish.image, `dish-${dish.slug}`)

    /** @type {Record<string, unknown>} */
    const doc = {
      _id: id,
      _type: 'menuDish',
      name: localeString(dish.name),
      slug: {_type: 'slug', current: dish.slug},
      category: {_type: 'reference', _ref: categoryId},
      image: imageField(assetId, dish.name),
      description: localeString(dish.description),
      price: dish.price,
      weight: dish.weight,
      available: true,
      order: i + 1,
    }
    if (dish.oldPrice != null) doc.oldPrice = dish.oldPrice
    if (dish.tag) doc.tag = dish.tag

    await client.createOrReplace(doc)
    console.log(`  saved ${id}`)
  }

  const counts = await client.fetch(`{
    "categories": count(*[_type == "menuCategory"]),
    "dishes": count(*[_type == "menuDish"])
  }`)
  console.log('Done:', counts)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
