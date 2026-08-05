import type {StructureBuilder, StructureResolver} from 'sanity/structure'

/**
 * Studio structure.
 *
 * Розділ «Блог» — статті, автори та SEO-налаштування сторінки блогу.
 */
export const structure: StructureResolver = (S: StructureBuilder) =>
  S.list()
    .title('Контент')
    .items([
      S.listItem()
        .title('📰 Блог')
        .child(
          S.list()
            .title('Блог')
            .items([
              S.listItem()
                .title('Статті')
                .child(
                  S.documentTypeList('blogPost')
                    .title('Статті блогу')
                    .defaultOrdering([{field: '_createdAt', direction: 'desc'}]),
                ),
              S.listItem()
                .title('Автори')
                .child(
                  S.documentTypeList('blogAuthor')
                    .title('Автори блогу')
                    .defaultOrdering([{field: 'name', direction: 'asc'}]),
                ),
              S.divider(),
              S.listItem()
                .title('Налаштування сторінки блогу')
                .child(
                  S.document()
                    .schemaType('blogPage')
                    .documentId('blogPage')
                    .title('Сторінка блогу'),
                ),
            ]),
        ),
    ])
