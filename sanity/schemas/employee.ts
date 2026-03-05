import { defineType, defineField } from 'sanity'
import { UsersIcon } from '@sanity/icons'

export default defineType({
  name: 'employee',
  title: 'Employee',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'role', type: 'string' }),
    defineField({ name: 'bio', type: 'text' }),
  ],
  preview: { select: { title: 'name', subtitle: 'role' } },
})
