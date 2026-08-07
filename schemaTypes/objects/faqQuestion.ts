import {defineField, defineType} from 'sanity'
import {
  validateLocaleArrays,
  validateLocaleStrings,
  type LocaleArrayValue,
  type LocaleStringValue,
} from '../lib/localeValidation'

/**
 * FAQ-питання — вбудований об'єкт (НЕ окремий документ).
 *
 * Використовується inline у полі customFaq статті блогу (blogPost).
 * Кожна стаття формує власний список питань вручну — без вибору із
 * загального довідника. Відповідь — Portable Text: текст, списки,
 * посилання та блок «Кнопка».
 */
export const faqQuestion = defineType({
  name: 'faqQuestion',
  title: 'FAQ — питання',
  type: 'object',
  fields: [
    defineField({
      name: 'question',
      title: 'Питання',
      type: 'localeString',
      validation: (rule) =>
        rule
          .required()
          .custom((value: LocaleStringValue | undefined) =>
            validateLocaleStrings(value, {required: true}),
          ),
    }),
    defineField({
      name: 'answer',
      title: 'Відповідь',
      type: 'localeFaqAnswer',
      validation: (rule) =>
        rule
          .required()
          .custom((value: LocaleArrayValue | undefined) =>
            validateLocaleArrays(value, {required: true}),
          ),
    }),
  ],
  preview: {
    select: {title: 'question.uk'},
    prepare: ({title}) => ({
      title: title || 'Питання без заголовка',
      subtitle: 'FAQ',
    }),
  },
})
