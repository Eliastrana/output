import { StructureResolver } from 'sanity/structure'
import { DocumentTextIcon, HomeIcon, UsersIcon, PackageIcon, CogIcon } from '@sanity/icons'

const singletonTypes = new Set(['footer','homePage','aboutPage','redaksjonenPage','vedtekterPage','internPage'])

const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Home')
        .icon(HomeIcon)
        .child(S.editor().id('homePage').schemaType('homePage').documentId('homePage')),
      S.listItem()
        .title('About')
        .icon(UsersIcon)
        .child(S.editor().id('aboutPage').schemaType('aboutPage').documentId('aboutPage')),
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
      S.listItem()
        .title('Projects')
        .icon(PackageIcon)
        .schemaType('project')
        .child(S.documentTypeList('project').title('Projects')),
      ...S.documentTypeListItems().filter((dt) => !singletonTypes.has(dt.getId() as string)),
    ])

export default structure
