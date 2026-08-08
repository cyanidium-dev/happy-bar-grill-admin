import {defineField, defineType} from 'sanity'
import {validateLocaleStrings, type LocaleStringValue} from '../lib/localeValidation'

/**
 * Баннер сторінки меню (happy-bar-grill-frontend: `/menu` та
 * `/menu/[category]` — компонент `MenuBanner`).
 * Синглтон: один документ з фіксованим id `menuPageBanner`.
 */
export const menuPageBanner = defineType({
  name: 'menuPageBanner',
  title: 'Баннер сторінки меню',
  type: 'document',
  fields: [
    defineField({
      name: 'imageDesktop',
      title: 'Зображення (десктоп)',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Альтернативний текст',
          type: 'localeString',
          description: 'Важливо для SEO та доступності',
          validation: (rule) =>
            rule
              .required()
              .custom((value: LocaleStringValue | undefined) =>
                validateLocaleStrings(value, {required: true}),
              ),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'imageMobile',
      title: 'Зображення (мобільне)',
      description: 'Якщо не завантажено — на мобільному використовується десктопне',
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
      name: 'href',
      title: 'Посилання',
      description:
        'Необовʼязкове. Відносний шлях (наприклад /menu/burgers-and-sandwiches) або повний URL',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      media: 'imageDesktop',
      altUk: 'imageDesktop.alt.uk',
    },
    prepare({media, altUk}) {
      return {
        title: 'Баннер сторінки меню',
        subtitle: altUk || 'Промо-банер каталогу меню',
        media,
      }
    },
  },
})
