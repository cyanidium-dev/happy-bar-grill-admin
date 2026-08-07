import {defineField, defineType} from 'sanity'
import {articlePortableTextOf} from './articlePortableText'

export const localeArticlePortableText = defineType({
  name: 'localeArticlePortableText',
  title: 'Локалізований контент',
  type: 'object',
  fields: [
    defineField({
      name: 'uk',
      title: 'Українська',
      type: 'array',
      of: articlePortableTextOf,
    }),
    defineField({
      name: 'ru',
      title: 'Російська',
      type: 'array',
      of: articlePortableTextOf,
    }),
  ],
})

export const localeFaqAnswer = defineType({
  name: 'localeFaqAnswer',
  title: 'Локалізована відповідь FAQ',
  type: 'object',
  fields: [
    defineField({
      name: 'uk',
      title: 'Українська',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [{title: 'Normal', value: 'normal'}],
          lists: [{title: 'Bullet', value: 'bullet'}],
          marks: {
            decorators: [
              {title: 'Strong', value: 'strong'},
              {title: 'Emphasis', value: 'em'},
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Посилання в тексті',
                fields: [
                  defineField({name: 'href', type: 'url'}),
                  defineField({name: 'newTab', type: 'boolean', initialValue: false}),
                ],
              },
            ],
          },
        },
        {type: 'faqAnswerButton'},
      ],
    }),
    defineField({
      name: 'ru',
      title: 'Російська',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [{title: 'Normal', value: 'normal'}],
          lists: [{title: 'Bullet', value: 'bullet'}],
          marks: {
            decorators: [
              {title: 'Strong', value: 'strong'},
              {title: 'Emphasis', value: 'em'},
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Посилання в тексті',
                fields: [
                  defineField({name: 'href', type: 'url'}),
                  defineField({name: 'newTab', type: 'boolean', initialValue: false}),
                ],
              },
            ],
          },
        },
        {type: 'faqAnswerButton'},
      ],
    }),
  ],
})
