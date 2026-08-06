// === Blog (за зразком kondor-pc-admin) ===
import {blogPost} from './documents/blogPost'
import {blogAuthor} from './documents/blogAuthor'
import {blogPage} from './documents/blogPage'
import {siteSeoPageTypes} from './documents/siteSeoPages'
import {seoSettings} from './objects/seoSettings'
import {faqAnswerButton} from './objects/faqAnswerButton'
import {faqQuestion} from './objects/faqQuestion'
import {gallerySection} from './objects/gallerySection'
// === Меню ===
import {menuCategory} from './documents/menuCategory'
import {menuDish} from './documents/menuDish'

export const schemaTypes = [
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
]
