import {defineField, defineType} from 'sanity'
import {validateLocaleStrings, type LocaleStringValue} from '../lib/localeValidation'

/**
 * Страва меню (happy-bar-grill-frontend: `/menu/[category]/[dish]`, картки
 * `DishCard` на головній та в каталозі). Значення `tag` відповідають
 * `DishTag` у фронтенді (bestseller/new/discount).
 */
export const menuDish = defineType({
  name: 'menuDish',
  title: 'Страва',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Назва страви',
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
        'Використовується у посиланні /menu/[категорія]/[slug]. Автоматично генерується з назви, але можна змінити вручну',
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
      name: 'category',
      title: 'Категорія',
      type: 'reference',
      to: [{type: 'menuCategory'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Фото страви',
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
      name: 'gallery',
      title: 'Галерея (сторінка страви)',
      description: 'Додаткові фото для сторінки страви',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Альтернативний текст',
              type: 'localeString',
              validation: (rule) =>
                rule.custom((value: LocaleStringValue | undefined) =>
                  validateLocaleStrings(value),
                ),
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'description',
      title: 'Опис страви',
      type: 'localeText',
      validation: (rule) =>
        rule
          .required()
          .custom((value: LocaleStringValue | undefined) =>
            validateLocaleStrings(value, {required: true}),
          ),
    }),
    defineField({
      name: 'ingredients',
      title: 'Склад',
      description: 'Перелік інгредієнтів страви (показується на сторінці страви)',
      type: 'localeText',
      validation: (rule) =>
        rule
          .required()
          .custom((value: LocaleStringValue | undefined) =>
            validateLocaleStrings(value, {required: true}),
          ),
    }),
    defineField({
      name: 'price',
      title: 'Ціна, грн',
      type: 'number',
      validation: (rule) => rule.required().positive(),
    }),
    defineField({
      name: 'oldPrice',
      title: 'Стара ціна, грн',
      description: 'Заповніть для акційних страв — на фронтенді показується закресленою',
      type: 'number',
      validation: (rule) => rule.positive(),
    }),
    defineField({
      name: 'weight',
      title: 'Вага, г',
      type: 'number',
      validation: (rule) => rule.required().positive(),
    }),
    defineField({
      name: 'tag',
      title: 'Позначка',
      description: 'Бейдж на картці страви',
      type: 'string',
      options: {
        list: [
          {title: 'Хіт (bestseller)', value: 'bestseller'},
          {title: 'Новинка (new)', value: 'new'},
          {title: 'Акція (discount)', value: 'discount'},
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'available',
      title: 'Доступна для замовлення',
      description: 'Вимкніть, щоб тимчасово прибрати страву з меню на фронтенді, не видаляючи її',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'showOnHomepage',
      title: 'Показувати на головній',
      description: 'Увімкніть, щоб страва з’являлась у блоці страв на головній сторінці',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Порядок сортування в категорії',
      description: 'Менше число — вище в списку. За замовчуванням сортування за назвою',
      type: 'number',
    }),
  ],
  orderings: [
    {
      title: 'Порядок сортування',
      name: 'orderAsc',
      by: [
        {field: 'category.name.uk', direction: 'asc'},
        {field: 'order', direction: 'asc'},
        {field: 'name.uk', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'name.uk',
      categoryName: 'category.name.uk',
      price: 'price',
      available: 'available',
      showOnHomepage: 'showOnHomepage',
      media: 'image',
    },
    prepare({title, categoryName, price, available, showOnHomepage, media}) {
      const pricePart = price ? `${price} грн` : 'Без ціни'
      const parts = [categoryName, pricePart]
      if (showOnHomepage) parts.push('На головній')
      if (available === false) parts.push('Прибрано з меню')
      return {
        title: title || 'Без назви',
        subtitle: parts.filter(Boolean).join(' · '),
        media,
      }
    },
  },
})
