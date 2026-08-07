import {defineField, defineType} from 'sanity'
import {
  validateLocaleArrays,
  validateLocaleStringMaxLength,
  validateLocaleStrings,
  type LocaleArrayValue,
  type LocaleStringValue,
} from '../lib/localeValidation'

export const seoSettings = defineType({
  name: 'seoSettings',
  title: 'SEO налаштування',
  type: 'object',
  fields: [
    defineField({
      name: 'metaTitle',
      type: 'localeString',
      title: 'SEO title',
      description: 'Заголовок сторінки для пошукових систем (до 60 символів)',
      validation: (rule) =>
        rule.custom((value: LocaleStringValue | undefined) => {
          const pair = validateLocaleStrings(value)
          if (pair !== true) return pair
          return validateLocaleStringMaxLength(value, 60)
        }),
    }),
    defineField({
      name: 'metaDescription',
      type: 'localeText',
      title: 'SEO description',
      description: 'Короткий опис сторінки (до 160 символів)',
      validation: (rule) =>
        rule.custom((value: LocaleStringValue | undefined) => {
          const pair = validateLocaleStrings(value)
          if (pair !== true) return pair
          return validateLocaleStringMaxLength(value, 260)
        }),
    }),
    defineField({
      name: 'keywords',
      type: 'localeKeywords',
      title: 'Ключові слова',
      description: 'Додайте ключові слова через список тегів',
      validation: (rule) =>
        rule.custom((value: LocaleArrayValue | undefined) => validateLocaleArrays(value)),
    }),
    defineField({
      name: 'opengraphTitle',
      type: 'localeString',
      title: 'OG title',
      description: 'Заголовок для соціальних мереж (якщо порожньо — використовується SEO title)',
      validation: (rule) =>
        rule.custom((value: LocaleStringValue | undefined) => {
          const pair = validateLocaleStrings(value)
          if (pair !== true) return pair
          return validateLocaleStringMaxLength(value, 70)
        }),
    }),
    defineField({
      name: 'opengraphDescription',
      type: 'localeText',
      title: 'OG description',
      description:
        'Опис для соціальних мереж (якщо порожньо — використовується SEO description)',
      validation: (rule) =>
        rule.custom((value: LocaleStringValue | undefined) => {
          const pair = validateLocaleStrings(value)
          if (pair !== true) return pair
          return validateLocaleStringMaxLength(value, 300)
        }),
    }),
    defineField({
      name: 'opengraphImage',
      type: 'image',
      title: 'Open Graph зображення',
      description: 'Зображення для спільного доступу у соціальних мережах (1200×630 px)',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'localeString',
          title: 'Альтернативний текст',
          description: 'Важливо для SEO та доступності',
          validation: (rule: any) =>
            rule.custom((value: LocaleStringValue | undefined) => validateLocaleStrings(value)),
        },
      ],
    }),
    defineField({
      name: 'content',
      type: 'localeArticlePortableText',
      title: 'Контент',
      description:
        'Додайте контент: заголовки, параграфи, списки, зображення, таблиці, кнопки',
      validation: (rule) =>
        rule.custom((value: LocaleArrayValue | undefined) => validateLocaleArrays(value)),
    }),
    defineField({
      name: 'schemaJson',
      type: 'file',
      title: 'schema.org JSON',
      description: 'Завантажте JSON файл зі структурованими даними',
      options: {
        accept: 'application/json',
        storeOriginalFilename: true,
      },
    }),
  ],
})
