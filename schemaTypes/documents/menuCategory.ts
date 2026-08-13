import {defineField, defineType} from 'sanity'
import {validateLocaleStrings, type LocaleStringValue} from '../lib/localeValidation'

/**
 * Категорія меню (happy-bar-grill-frontend: `/menu/[category]`).
 * Поле `upsell` дозволяє позначити категорію як «допродажну» — фронтенд
 * показує страви з таких категорій у блоці «Рекомендуємо» (кошик, чекаут тощо).
 */
export const menuCategory = defineType({
  name: 'menuCategory',
  title: 'Категорія меню',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Назва категорії',
      type: 'localeString',
      validation: (rule) =>
        rule
          .required()
          .custom((value: LocaleStringValue | undefined) =>
            validateLocaleStrings(value, {required: true}),
          ),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      title: 'Адреса (slug)',
      description:
        'Використовується у посиланні /menu/[slug]. Автоматично генерується з назви, але можна змінити вручну',
      validation: (rule) => rule.required(),
      options: {
        source: 'name.uk',
        maxLength: 96,
        slugify: (input: string) =>
          input
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9а-яіїєґ/\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-'),
        isUnique: (value, context) => context.defaultIsUnique(value, context),
      },
    }),
    defineField({
      name: 'image',
      title: 'Зображення категорії',
      description: 'Показується на плитці категорії на головній та в меню',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Альтернативний текст',
          type: 'localeString',
          description: 'Важливо для SEO та доступності',
          validation: (rule) =>
            rule.custom((value: LocaleStringValue | undefined) => validateLocaleStrings(value)),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Опис категорії',
      description: 'Короткий опис, який може показуватись на сторінці категорії',
      type: 'localeText',
      validation: (rule) =>
        rule.custom((value: LocaleStringValue | undefined) => validateLocaleStrings(value)),
    }),
    defineField({
      name: 'upsell',
      title: 'Допродажі',
      description:
        'Якщо увімкнено — страви цієї категорії будуть показуватись на фронтенді у блоці «Рекомендуємо» (допродажі в кошику/чекауті тощо).',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Порядок сортування',
      description: 'Менше число — вище в списку категорій. За замовчуванням сортування за назвою',
      type: 'number',
    }),
    defineField({
      name: 'seo',
      type: 'seoSettings',
      title: 'SEO блок',
    }),
  ],
  orderings: [
    {
      title: 'Порядок сортування',
      name: 'orderAsc',
      by: [
        {field: 'order', direction: 'asc'},
        {field: 'name.uk', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'name.uk',
      slug: 'slug.current',
      upsell: 'upsell',
      media: 'image',
    },
    prepare({title, slug, upsell, media}) {
      const slugPart = slug ? `/menu/${slug}` : 'Slug не налаштований'
      return {
        title: title || 'Без назви',
        subtitle: upsell ? `${slugPart} · Допродажі` : slugPart,
        media,
      }
    },
  },
})
