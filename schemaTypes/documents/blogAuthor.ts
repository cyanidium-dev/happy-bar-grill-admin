import {defineField, defineType} from 'sanity'
import {validateLocaleStrings, type LocaleStringValue} from '../lib/localeValidation'

export const blogAuthor = defineType({
  name: 'blogAuthor',
  title: 'Автор блогу',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: "Ім'я",
      type: 'localeString',
      validation: (rule) =>
        rule
          .required()
          .custom((value: LocaleStringValue | undefined) =>
            validateLocaleStrings(value, {required: true}),
          ),
    }),
    defineField({
      name: 'photo',
      title: 'Фото',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Альтернативний текст',
          type: 'localeString',
          validation: (rule) =>
            rule.custom((value: LocaleStringValue | undefined) => validateLocaleStrings(value)),
        }),
      ],
    }),
    defineField({
      name: 'profileUrl',
      title: 'Посилання на профіль',
      description: 'URL сторінки автора (внутрішній або зовнішній)',
      type: 'string',
    }),
  ],
  preview: {
    select: {title: 'name.uk', media: 'photo'},
    prepare({title, media}) {
      return {
        title: title || "Без імені",
        media,
      }
    },
  },
})
