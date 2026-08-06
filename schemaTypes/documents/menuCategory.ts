import {defineField, defineType} from 'sanity'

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
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      title: 'Адреса (slug)',
      description: 'Використовується у посиланні /menu/[slug]. Автоматично генерується з назви, але можна змінити вручну',
      validation: (rule) => rule.required(),
      options: {
        source: 'name',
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
          type: 'string',
          description: 'Важливо для SEO та доступності',
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Опис категорії',
      description: 'Короткий опис, який може показуватись на сторінці категорії',
      type: 'text',
      rows: 3,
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
  ],
  orderings: [
    {
      title: 'Порядок сортування',
      name: 'orderAsc',
      by: [
        {field: 'order', direction: 'asc'},
        {field: 'name', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'name',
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
