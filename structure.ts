import type {StructureBuilder, StructureResolver} from 'sanity/structure'
import {SEO_MENU_ITEMS} from './schemaTypes/documents/siteSeoPages'

function seoMenuItem(
  S: StructureBuilder,
  item: (typeof SEO_MENU_ITEMS)[number],
) {
  return S.listItem()
    .title(item.menuTitle)
    .child(
      S.document()
        .schemaType(item.schemaType)
        .documentId(item.documentId)
        .title(item.menuTitle),
    )
}

/**
 * Studio structure.
 *
 * «Блог» — статті та автори.
 * «SEO» — SEO-налаштування сторінок сайту (зокрема сторінки блогу).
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
            ]),
        ),
      S.divider(),
      S.listItem()
        .title('🔍 SEO')
        .child(
          S.list()
            .title('SEO')
            .items(SEO_MENU_ITEMS.map((item) => seoMenuItem(S, item))),
        ),
    ])
