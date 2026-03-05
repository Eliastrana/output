import { StructureResolver } from 'sanity/structure'
import { DocumentTextIcon, UsersIcon, CogIcon, BookIcon } from '@sanity/icons'

const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Utgaver')
        .icon(BookIcon)
        .schemaType('utgave')
        .child(S.documentTypeList('utgave').title('Utgaver')),
      S.listItem()
        .title('Redaksjonen')
        .icon(UsersIcon)
        .child(S.editor().id('redaksjonenPage').schemaType('redaksjonenPage').documentId('redaksjonenPage')),
      S.listItem()
        .title('Vedtekter')
        .icon(DocumentTextIcon)
        .child(S.editor().id('vedtekterPage').schemaType('vedtekterPage').documentId('vedtekterPage')),
      S.listItem()
        .title('Intern')
        .icon(UsersIcon)
        .child(S.editor().id('internPage').schemaType('internPage').documentId('internPage')),
      S.listItem()
        .title('Footer')
        .icon(CogIcon)
        .child(S.editor().id('footer').schemaType('footer').documentId('footer')),
      S.divider(),
    ])

export default structure
