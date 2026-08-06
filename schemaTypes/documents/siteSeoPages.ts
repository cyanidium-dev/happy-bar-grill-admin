import {createSeoSingleton, type SeoSingletonConfig} from './createSeoSingleton'

/**
 * SEO-синглтони інших сторінок сайту (крім blogPage — вже існує окремо).
 * Список сторінок відповідає статичним маршрутам happy-bar-grill-frontend
 * (src/app/[locale]/...). Додавайте сюди нові сторінки за потреби.
 */
export const SITE_SEO_PAGE_CONFIGS: readonly SeoSingletonConfig[] = [
  {
    name: 'seoHomePage',
    title: 'Головна сторінка',
    subtitle: 'SEO для головної',
  },
  {
    name: 'seoMenuPage',
    title: 'Меню',
    subtitle: 'SEO для сторінки меню',
  },
  {
    name: 'seoDeliveryPage',
    title: 'Доставка та оплата',
    subtitle: 'SEO для сторінки доставки та оплати',
  },
  {
    name: 'seoAboutPage',
    title: 'Про нас',
    subtitle: 'SEO для сторінки "Про нас"',
  },
  {
    name: 'seoContactsPage',
    title: 'Контакти',
    subtitle: 'SEO для сторінки контактів',
  },
]

export const siteSeoPageTypes = SITE_SEO_PAGE_CONFIGS.map(createSeoSingleton)

export const SEO_MENU_ITEMS = [
  {schemaType: 'blogPage', documentId: 'blogPage', menuTitle: 'Блог'},
  ...SITE_SEO_PAGE_CONFIGS.map((page) => ({
    schemaType: page.name,
    documentId: page.name,
    menuTitle: page.title,
  })),
] as const
