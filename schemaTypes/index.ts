// === Blog (за зразком kondor-pc-admin) ===
import {blogPost} from './documents/blogPost'
import {blogAuthor} from './documents/blogAuthor'
import {blogPage} from './documents/blogPage'
import {siteSeoPageTypes} from './documents/siteSeoPages'
import {seoSettings} from './objects/seoSettings'
import {faqAnswerButton} from './objects/faqAnswerButton'
import {faqQuestion} from './objects/faqQuestion'
import {gallerySection} from './objects/gallerySection'
import {localeString, localeText, localeKeywords} from './objects/localeString'
import {localeArticlePortableText, localeFaqAnswer} from './objects/localePortableText'
// === Меню ===
import {menuCategory} from './documents/menuCategory'
import {menuDish} from './documents/menuDish'
// === Баннери ===
import {menuPageBanner} from './documents/menuPageBanner'

export const schemaTypes = [
  // locale objects
  localeString,
  localeText,
  localeKeywords,
  localeArticlePortableText,
  localeFaqAnswer,
  // blog documents
  blogPost,
  blogAuthor,
  blogPage,
  ...siteSeoPageTypes,
  // blog support objects
  seoSettings,
  faqAnswerButton,
  faqQuestion,
  gallerySection,
  // menu documents
  menuCategory,
  menuDish,
  // banners
  menuPageBanner,
]
