import { defineType, defineField } from 'sanity'
import { UsersIcon } from '@sanity/icons'

export default defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({ name: 'title', type: 'string', initialValue: 'About' }),
    defineField({ name: 'body', type: 'text' }),
    defineField({ name: 'employees', type: 'array', of: [{ type: 'reference', to: [{ type: 'employee' }] }] }),
  ],
  preview: { select: { title: 'title' } },
})
