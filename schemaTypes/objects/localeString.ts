import {defineField, defineType} from 'sanity'

const translationFieldset = {
  name: 'translations',
  title: 'Переклади',
  options: {columns: 2 as const},
}

export const localeString = defineType({
  name: 'localeString',
  title: 'Локалізований рядок',
  type: 'object',
  fieldsets: [translationFieldset],
  fields: [
    defineField({
      name: 'uk',
      title: 'Українська',
      type: 'string',
      fieldset: 'translations',
    }),
    defineField({
      name: 'ru',
      title: 'Російська',
      type: 'string',
      fieldset: 'translations',
    }),
  ],
})

export const localeText = defineType({
  name: 'localeText',
  title: 'Локалізований текст',
  type: 'object',
  fieldsets: [translationFieldset],
  fields: [
    defineField({
      name: 'uk',
      title: 'Українська',
      type: 'text',
      rows: 3,
      fieldset: 'translations',
    }),
    defineField({
      name: 'ru',
      title: 'Російська',
      type: 'text',
      rows: 3,
      fieldset: 'translations',
    }),
  ],
})

export const localeKeywords = defineType({
  name: 'localeKeywords',
  title: 'Локалізовані ключові слова',
  type: 'object',
  fieldsets: [translationFieldset],
  fields: [
    defineField({
      name: 'uk',
      title: 'Українська',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      fieldset: 'translations',
    }),
    defineField({
      name: 'ru',
      title: 'Російська',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      fieldset: 'translations',
    }),
  ],
})
