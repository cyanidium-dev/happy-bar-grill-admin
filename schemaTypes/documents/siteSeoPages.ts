import {createSeoSingleton, type SeoSingletonConfig} from './createSeoSingleton'

/**
 * SEO-синглтони інших сторінок сайту (крім blogPage — вже існує окремо).
 * Додавайте сюди нові сторінки за потреби, наприклад головну, контакти тощо.
 */
export const SITE_SEO_PAGE_CONFIGS: readonly SeoSingletonConfig[] = []

export const siteSeoPageTypes = SITE_SEO_PAGE_CONFIGS.map(createSeoSingleton)

export const SEO_MENU_ITEMS = [
  {schemaType: 'blogPage', documentId: 'blogPage', menuTitle: 'Блог'},
  ...SITE_SEO_PAGE_CONFIGS.map((page) => ({
    schemaType: page.name,
    documentId: page.name,
    menuTitle: page.title,
  })),
] as const
