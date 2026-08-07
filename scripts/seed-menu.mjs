/**
 * Seed menu categories & dishes from happy-bar-grill-frontend mock data.
 * Images are downloaded from Unsplash URLs and uploaded to Sanity assets.
 *
 * Usage:
 *   SANITY_AUTH_TOKEN=... node scripts/seed-menu.mjs
 *   SANITY_AUTH_TOKEN=... node scripts/seed-menu.mjs --patch-copy
 *     (оновлює лише description + ingredients у наявних стравах)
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

/**
 * Full menu catalog + promo-only dishes from home.ts.
 * `description` / `ingredients` may be a string (copied to uk+ru) or `{uk, ru}`.
 */
/** @type {Array<{slug: string, categorySlug: string, name: string, description: string | {uk: string, ru: string}, ingredients: string | {uk: string, ru: string}, price: number, oldPrice?: number, weight: number, tag?: string, image: string}>} */
const dishes = [
  {
    slug: 'ribeye-steak',
    categorySlug: 'grill-and-mains',
    name: 'Стейк Рібай',
    description: {
      uk: 'Преміальний стейк рібай з мармурової яловичини, обсмажений на відкритому грилі до соковитої середньої прожарки. Перед подачею приправляємо морською сіллю, свіжим розмарином і краплею оливкової олії — мʼясо зберігає насичений смак і аромат диму.',
      ru: 'Премиальный стейк рибай из мраморной говядины, обжаренный на открытом гриле до сочной средней прожарки. Перед подачей приправляем морской солью, свежим розмарином и каплей оливкового масла — мясо сохраняет насыщенный вкус и аромат дыма.',
    },
    ingredients: {
      uk: 'Яловичина рібай, морська сіль, свіжий розмарин, оливкова олія, чорний перець',
      ru: 'Говядина рибай, морская соль, свежий розмарин, оливковое масло, чёрный перец',
    },
    price: 420,
    weight: 300,
    tag: 'bestseller',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=800&q=80',
  },
  {
    slug: 'bbq-pork-ribs',
    categorySlug: 'grill-and-mains',
    name: 'Свинячі ребра BBQ',
    description: {
      uk: 'Свинячі ребра повільного томління, мариновані в фірмовому соусі BBQ з нотками копченості та легкої солодкості. Мʼясо легко відходить від кістки, подаємо з додатковим соусом і свіжою зеленню.',
      ru: 'Свиные рёбра медленного томления, маринованные в фирменном соусе BBQ с нотками копчёности и лёгкой сладости. Мясо легко отходит от кости, подаём с дополнительным соусом и свежей зеленью.',
    },
    ingredients: {
      uk: 'Свинячі ребра, соус BBQ, коричневий цукор, паприка, часник, цибуля, яблучний оцет, сіль, перець',
      ru: 'Свиные рёбра, соус BBQ, коричневый сахар, паприка, чеснок, лук, яблочный уксус, соль, перец',
    },
    price: 380,
    weight: 450,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
  },
  {
    slug: 'grilled-chicken-fillet',
    categorySlug: 'grill-and-mains',
    name: 'Куряче філе на грилі',
    description: {
      uk: 'Ніжне куряче філе в легкому маринаді з трав і лимонного соку, запечене на грилі до золотистої скоринки. Подаємо з овочами-гриль — цукіні, перець і баклажан — для збалансованої та ситної страви.',
      ru: 'Нежное куриное филе в лёгком маринаде из трав и лимонного сока, запечённое на гриле до золотистой корочки. Подаём с овощами-гриль — цукини, перец и баклажан — для сбалансированного и сытного блюда.',
    },
    ingredients: {
      uk: 'Куряче філе, цукіні, болгарський перець, баклажан, лимон, оливкова олія, часник, прованські трави, сіль, перець',
      ru: 'Куриное филе, цукини, болгарский перец, баклажан, лимон, оливковое масло, чеснок, прованские травы, соль, перец',
    },
    price: 240,
    weight: 320,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80',
  },
  {
    slug: 'grill-set-for-two',
    categorySlug: 'grill-and-mains',
    name: 'Гриль-сет для двох',
    description: {
      uk: 'Щедре асорті мʼяса на грилі для двох: стейк, свинячі ребра, курячі крильця та ковбаски. До комплекту входять овочі-гриль і набір фірмових соусів — зручний формат для спільного столу без зайвих роздумів.',
      ru: 'Щедрое ассорти мяса на гриле для двоих: стейк, свиные рёбра, куриные крылышки и колбаски. В комплект входят овощи-гриль и набор фирменных соусов — удобный формат для общего стола без лишних раздумий.',
    },
    ingredients: {
      uk: 'Яловичина, свинячі ребра, курячі крильця, ковбаски, овочі-гриль, соус BBQ, часниковий соус, зелень',
      ru: 'Говядина, свиные рёбра, куриные крылышки, колбаски, овощи-гриль, соус BBQ, чесночный соус, зелень',
    },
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
    description: {
      uk: 'Фірмовий бургер на мʼякій булочці бріош: соковита котлета з мармурової яловичини, плавлений чеддер, карамелізована цибуля та фірмовий соус з ноткою диму. Додаємо свіжий салат, томат і маринований огірок для контрасту текстур.',
      ru: 'Фирменный бургер на мягкой булочке бриошь: сочная котлета из мраморной говядины, плавленый чеддер, карамелизированный лук и фирменный соус с ноткой дыма. Добавляем свежий салат, томат и маринованный огурец для контраста текстур.',
    },
    ingredients: {
      uk: 'Булочка бріош, яловича котлета, сир чеддер, салат айсберг, томат, маринований огірок, карамелізована цибуля, фірмовий соус',
      ru: 'Булочка бриошь, говяжья котлета, сыр чеддер, салат айсберг, томат, маринованный огурец, карамелизированный лук, фирменный соус',
    },
    price: 260,
    weight: 380,
    tag: 'bestseller',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
  },
  {
    slug: 'classic-cheeseburger',
    categorySlug: 'burgers-and-sandwiches',
    name: 'Чізбургер Класик',
    description: {
      uk: 'Класичний чізбургер з подвійним шаром чеддера, соковитою яловичою котлетою та хрустким маринованим огірком. Простий і знайомий смак у ресторанній подачі — з мʼякою булочкою та легким соусом.',
      ru: 'Классический чизбургер с двойным слоем чеддера, сочной говяжьей котлетой и хрустящим маринованным огурцом. Простой и знакомый вкус в ресторанной подаче — с мягкой булочкой и лёгким соусом.',
    },
    ingredients: {
      uk: 'Булочка, яловича котлета, сир чеддер (подвійний), маринований огірок, кетчуп, гірчиця, цибуля',
      ru: 'Булочка, говяжья котлета, сыр чеддер (двойной), маринованный огурец, кетчуп, горчица, лук',
    },
    price: 220,
    weight: 340,
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=800&q=80',
  },
  {
    slug: 'club-sandwich',
    categorySlug: 'burgers-and-sandwiches',
    name: 'Клаб-сендвіч',
    description: {
      uk: 'Тришаровий клаб-сендвіч на хрусткому тості: соковита курка, хрусткий бекон, яйце, свіжі томати та лист салату. Збираємо з легким майонезом — ситна страва, яку зручно ділити або взяти з собою.',
      ru: 'Трёхслойный клаб-сэндвич на хрустящем тосте: сочная курица, хрустящий бекон, яйцо, свежие томаты и лист салата. Собираем с лёгким майонезом — сытное блюдо, которое удобно делить или взять с собой.',
    },
    ingredients: {
      uk: 'Тостовий хліб, куряче філе, бекон, яйце, томат, салат, майонез, сіль, перець',
      ru: 'Тостовый хлеб, куриное филе, бекон, яйцо, томат, салат, майонез, соль, перец',
    },
    price: 190,
    weight: 300,
    tag: 'new',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=800&q=80',
  },
  {
    slug: 'california-set',
    categorySlug: 'sushi-and-asian',
    name: 'Сет Каліфорнія',
    description: {
      uk: 'Великий сет із 32 роликів у стилі Каліфорнія: ніжний лосось, крабовий мікс і стигле авокадо в обгортці з рисом і норі. Ідеальний варіант для компанії — з васабі, імбирем і соєвим соусом у комплекті.',
      ru: 'Большой сет из 32 роллов в стиле Калифорния: нежный лосось, крабовый микс и спелый авокадо в обёртке из риса и нори. Идеальный вариант для компании — с васаби, имбирём и соевым соусом в комплекте.',
    },
    ingredients: {
      uk: 'Рис для суші, норі, лосось, крабовий мікс, авокадо, огірок, кунжут, васабі, імбир, соєвий соус',
      ru: 'Рис для суши, нори, лосось, крабовый микс, авокадо, огурец, кунжут, васаби, имбирь, соевый соус',
    },
    price: 540,
    weight: 900,
    tag: 'new',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80',
  },
  {
    slug: 'philadelphia-roll',
    categorySlug: 'sushi-and-asian',
    name: 'Філадельфія',
    description: {
      uk: 'Класичні роли Філадельфія з ніжним лососем і вершковим сиром у центрі. Рис зварюємо з рисовим оцтом, подаємо з васабі та маринованим імбирем — знайомий смак у акуратній порції.',
      ru: 'Классические роллы Филадельфия с нежным лососем и сливочным сыром в центре. Рис варим с рисовым уксусом, подаём с васаби и маринованным имбирём — знакомый вкус в аккуратной порции.',
    },
    ingredients: {
      uk: 'Рис для суші, норі, лосось, вершковий сир, огірок, васабі, імбир, соєвий соус',
      ru: 'Рис для суши, нори, лосось, сливочный сыр, огурец, васаби, имбирь, соевый соус',
    },
    price: 320,
    weight: 280,
    tag: 'bestseller',
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80',
  },
  {
    slug: 'wok-noodles-chicken',
    categorySlug: 'sushi-and-asian',
    name: 'Локшина WOK з куркою',
    description: {
      uk: 'Смажена локшина wok з шматочками курячого філе, хрусткими овочами та соусом теріякі. Готуємо на сильному вогні, щоб зберегти текстуру овочів і насичений азійський смак страви.',
      ru: 'Жареная лапша wok с кусочками куриного филе, хрустящими овощами и соусом терияки. Готовим на сильном огне, чтобы сохранить текстуру овощей и насыщенный азиатский вкус блюда.',
    },
    ingredients: {
      uk: 'Яєчна локшина, куряче філе, болгарський перець, морква, капуста, цибуля, соус теріякі, кунжутна олія, часник, кунжут',
      ru: 'Яичная лапша, куриное филе, болгарский перец, морковь, капуста, лук, соус терияки, кунжутное масло, чеснок, кунжут',
    },
    price: 210,
    weight: 400,
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80',
  },
  {
    slug: 'caesar-chicken',
    categorySlug: 'salads-and-starters',
    name: 'Цезар з куркою',
    description: {
      uk: 'Класичний Цезар з хрустким листям романо, курячим філе на грилі, сиром пармезан і домашніми крутонами. Заправляємо кремовим соусом Цезар — свіжий і ситний салат як основна страва або легка закуска.',
      ru: 'Классический Цезарь с хрустящими листьями романо, куриным филе на гриле, сыром пармезан и домашними крутонами. Заправляем кремовым соусом Цезарь — свежий и сытный салат как основное блюдо или лёгкая закуска.',
    },
    ingredients: {
      uk: 'Салат романо, куряче філе, пармезан, крутони, соус Цезар, оливкова олія, часник, сіль, перець',
      ru: 'Салат романо, куриное филе, пармезан, крутоны, соус Цезарь, оливковое масло, чеснок, соль, перец',
    },
    price: 210,
    weight: 280,
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=800&q=80',
  },
  {
    slug: 'greek-salad',
    categorySlug: 'salads-and-starters',
    name: 'Грецький салат',
    description: {
      uk: 'Свіжий грецький салат з стиглими томатами, огірками, болгарським перцем, червоною цибулею, маслинами та сиром фета. Заправляємо оливковою олією та орегано — легка середземноморська класика.',
      ru: 'Свежий греческий салат со спелыми томатами, огурцами, болгарским перцем, красным луком, маслинами и сыром фета. Заправляем оливковым маслом и орегано — лёгкая средиземноморская классика.',
    },
    ingredients: {
      uk: 'Томати, огірок, болгарський перець, червона цибуля, сир фета, маслини, оливкова олія, орегано, сіль',
      ru: 'Томаты, огурец, болгарский перец, красный лук, сыр фета, маслины, оливковое масло, орегано, соль',
    },
    price: 180,
    weight: 260,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
  },
  {
    slug: 'cheese-platter',
    categorySlug: 'salads-and-starters',
    name: 'Сирна тарілка',
    description: {
      uk: 'Асорті відбірних сирів різної зрілості — від ніжних вершкових до насичених витриманих. Подаємо з медом, горіхами та свіжим виноградом: зручна закуска до вина чи для компанії.',
      ru: 'Ассорти отборных сыров разной зрелости — от нежных сливочных до насыщенных выдержанных. Подаём с мёдом, орехами и свежим виноградом: удобная закуска к вину или для компании.',
    },
    ingredients: {
      uk: 'Сир камамбер, сир чеддер, сир з блакитною пліснявою, пармезан, мед, волоські горіхи, виноград, крекери',
      ru: 'Сыр камамбер, сыр чеддер, сыр с голубой плесенью, пармезан, мёд, грецкие орехи, виноград, крекеры',
    },
    price: 320,
    weight: 220,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
  },
  {
    slug: 'lunch-of-the-day',
    categorySlug: 'salads-and-starters',
    name: 'Ланч дня',
    description: {
      uk: 'Комплексний ланч дня за спеціальною ціною: сезонний суп, основна страва на вибір шефа та напій. Зручний формат для швидкого обіду в будні без компромісів у смаку.',
      ru: 'Комплексный ланч дня по специальной цене: сезонный суп, основное блюдо на выбор шефа и напиток. Удобный формат для быстрого обеда в будни без компромиссов во вкусе.',
    },
    ingredients: {
      uk: 'Суп дня, основна страва дня, гарнір, напій (залежить від меню дня)',
      ru: 'Суп дня, основное блюдо дня, гарнир, напиток (зависит от меню дня)',
    },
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
    description: {
      uk: 'Класична неаполітанська Маргарита на тонкому тісті: томатний соус з стиглих помідорів, моцарела фіор ді латте та свіжий базилік. Випікаємо до румʼяної скоринки — проста й виразна італійська класика.',
      ru: 'Классическая неаполитанская Маргарита на тонком тесте: томатный соус из спелых помидоров, моцарелла фиор ди латте и свежий базилик. Выпекаем до румяной корочки — простая и выразительная итальянская классика.',
    },
    ingredients: {
      uk: 'Тісто для піци, томатний соус, моцарела фіор ді латте, свіжий базилік, оливкова олія, сіль',
      ru: 'Тесто для пиццы, томатный соус, моцарелла фиор ди латте, свежий базилик, оливковое масло, соль',
    },
    price: 230,
    weight: 450,
    image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=800&q=80',
  },
  {
    slug: 'pasta-carbonara',
    categorySlug: 'pizza-and-pasta',
    name: 'Паста Карбонара',
    description: {
      uk: 'Класична карбонара на спагеті з хрустким беконом, вершковим соусом і тертим пармезаном. Готуємо al dente та подаємо одразу з чорним перцем — насичена італійська паста без зайвих добавок.',
      ru: 'Классическая карбонара на спагетти с хрустящим беконом, сливочным соусом и тёртым пармезаном. Готовим al dente и подаём сразу с чёрным перцем — насыщенная итальянская паста без лишних добавок.',
    },
    ingredients: {
      uk: 'Спагеті, бекон, вершки, яєчний жовток, пармезан, чорний перець, сіль, часник',
      ru: 'Спагетти, бекон, сливки, яичный желток, пармезан, чёрный перец, соль, чеснок',
    },
    price: 250,
    weight: 380,
    tag: 'bestseller',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80',
  },
  {
    slug: 'family-pizza-combo',
    categorySlug: 'pizza-and-pasta',
    name: 'Сімейне комбо піц',
    description: {
      uk: 'Сімейне комбо: дві великі піци на ваш вибір із меню плюс напої у подарунок. Вигідний формат для компанії вдома чи за спільним столом — без зайвих доплат за напої.',
      ru: 'Семейное комбо: две большие пиццы на ваш выбор из меню плюс напитки в подарок. Выгодный формат для компании дома или за общим столом — без лишних доплат за напитки.',
    },
    ingredients: {
      uk: 'Дві великі піци на вибір, напої (залежить від обраних позицій)',
      ru: 'Две большие пиццы на выбор, напитки (зависит от выбранных позиций)',
    },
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
    description: {
      uk: 'Легкий італійський аперитив: Aperol, охолоджене просекко та содова зі шматочком апельсина. Подаємо з льодом — освіжаючий коктейль для теплого вечора або початку трапези.',
      ru: 'Лёгкий итальянский аперитив: Aperol, охлаждённое просекко и содовая с долькой апельсина. Подаём со льдом — освежающий коктейль для тёплого вечера или начала трапезы.',
    },
    ingredients: {
      uk: 'Aperol, просекко, содова, апельсин, лід',
      ru: 'Aperol, просекко, содовая, апельсин, лёд',
    },
    price: 180,
    weight: 300,
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80',
  },
  {
    slug: 'mojito',
    categorySlug: 'cocktails-and-drinks',
    name: 'Мохіто',
    description: {
      uk: 'Класичне мохіто з білим ромом, свіжою мʼятою, лаймом і содовою. Злегка розминаємо мʼяту з цукром і лаймом, додаємо лід — освіжаючий коктейль із яскравою цитрусовою кислинкою.',
      ru: 'Классический мохито с белым ромом, свежей мятой, лаймом и содовой. Слегка разминаем мяту с сахаром и лаймом, добавляем лёд — освежающий коктейль с яркой цитрусовой кислинкой.',
    },
    ingredients: {
      uk: 'Білий ром, лайм, свіжа мʼята, цукор, содова, лід',
      ru: 'Белый ром, лайм, свежая мята, сахар, содовая, лёд',
    },
    price: 160,
    weight: 350,
    tag: 'new',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80',
  },
  {
    slug: 'homemade-lemonade',
    categorySlug: 'cocktails-and-drinks',
    name: 'Домашній лимонад',
    description: {
      uk: 'Домашній лимонад власного приготування — на вибір цитрусовий, ягідний або мʼятний. Готуємо зі свіжих фруктів і подаємо охолодженим з льодом: безалкогольна альтернатива для будь-якого столу.',
      ru: 'Домашний лимонад собственного приготовления — на выбор цитрусовый, ягодный или мятный. Готовим из свежих фруктов и подаём охлаждённым со льдом: безалкогольная альтернатива для любого стола.',
    },
    ingredients: {
      uk: 'Вода, лимон / ягоди / мʼята (на вибір), цукор або сироп, лід',
      ru: 'Вода, лимон / ягоды / мята (на выбор), сахар или сироп, лёд',
    },
    price: 90,
    weight: 400,
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80',
  },
  {
    slug: 'tiramisu',
    categorySlug: 'desserts',
    name: 'Тірамісу',
    description: {
      uk: 'Класичний італійський тірамісу з кремом маскарпоне, просоченими кавою савоярді та легким какао зверху. Ніжний, збалансований за солодкістю десерт — ідеальне завершення вечері.',
      ru: 'Классический итальянский тирамису с кремом маскарпоне, пропитанными кофе савоярди и лёгким какао сверху. Нежный, сбалансированный по сладости десерт — идеальное завершение ужина.',
    },
    ingredients: {
      uk: 'Маскарпоне, печиво савоярді, еспресо, яйце, цукор, какао, лікер (за рецептом)',
      ru: 'Маскарпоне, печенье савоярди, эспрессо, яйцо, сахар, какао, ликёр (по рецепту)',
    },
    price: 140,
    weight: 160,
    tag: 'new',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80',
  },
  {
    slug: 'new-york-cheesecake',
    categorySlug: 'desserts',
    name: 'Чізкейк Нью-Йорк',
    description: {
      uk: 'Класичний нью-йоркський чізкейк на пісочній основі з щільним вершковим сирним шаром. Печемо повільно для ідеальної текстури, подаємо охолодженим — насичений і водночас ніжний десерт.',
      ru: 'Классический нью-йоркский чизкейк на песочной основе с плотным сливочным сырным слоем. Печём медленно для идеальной текстуры, подаём охлаждённым — насыщенный и в то же время нежный десерт.',
    },
    ingredients: {
      uk: 'Сир вершковий, печиво для основи, вершки, яйце, цукор, ваніль, вершкове масло',
      ru: 'Сыр сливочный, печенье для основы, сливки, яйцо, сахар, ваниль, сливочное масло',
    },
    price: 150,
    weight: 180,
    tag: 'bestseller',
    image: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=800&q=80',
  },
  {
    slug: 'chocolate-fondant',
    categorySlug: 'desserts',
    name: 'Шоколадний фондан',
    description: {
      uk: 'Теплий шоколадний фондан із рідкою серединкою з темного шоколаду. Випікаємо безпосередньо перед подачею, щоб зберегти контраст хрусткої скоринки та розплавленої начинки — з кулькою морозива за бажанням.',
      ru: 'Тёплый шоколадный фондан с жидкой серединкой из тёмного шоколада. Выпекаем непосредственно перед подачей, чтобы сохранить контраст хрустящей корочки и расплавленной начинки — с шариком мороженого по желанию.',
    },
    ingredients: {
      uk: 'Темний шоколад, вершкове масло, яйце, цукор, борошно, какао, ваніль',
      ru: 'Тёмный шоколад, сливочное масло, яйцо, сахар, мука, какао, ваниль',
    },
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

/** @param {string | {uk: string, ru: string}} text */
function localeString(text) {
  if (typeof text === 'string') return {uk: text, ru: text}
  return {uk: text.uk, ru: text.ru}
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

  const patchCopyOnly = process.argv.includes('--patch-copy')

  if (patchCopyOnly) {
    console.log(`Patching description + ingredients for ${dishes.length} dishes…`)
    const transaction = client.transaction()
    for (const dish of dishes) {
      const id = `menuDish.${dish.slug}`
      transaction.patch(id, {
        set: {
          description: localeString(dish.description),
          ingredients: localeString(dish.ingredients),
        },
      })
      console.log(`  queue ${id}`)
    }
    await transaction.commit()
    console.log('Done: patched description and ingredients')
    return
  }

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
      ingredients: localeString(dish.ingredients),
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
