import { defineType, defineField } from 'sanity'
import { DocumentTextIcon } from '@sanity/icons'

export default defineType({
  name: 'vedtekterPage',
  title: 'Vedtekter Page',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({ name: 'title', type: 'string', initialValue: 'Vedtekter for IFI Avis' }),
    defineField({ name: 'lastUpdated', title: 'Sist oppdatert', type: 'string', initialValue: '4. april 2018' }),
    defineField({ name: 'body', title: 'Innhold', type: 'text', rows: 40 }),
  ],
  preview: { select: { title: 'title', subtitle: 'lastUpdated' } },
})
