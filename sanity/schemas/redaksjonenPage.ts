import { defineType, defineField } from 'sanity'
import { UsersIcon } from '@sanity/icons'

export default defineType({
  name: 'redaksjonenPage',
  title: 'Redaksjonen Page',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({ name: 'title', type: 'string', initialValue: 'Redaksjonen' }),
    defineField({
      name: 'medlemmer',
      title: 'Medlemmer',
      type: 'array',
      of: [
        defineField({
          name: 'medlem',
          title: 'Medlem',
          type: 'object',
          fields: [
            defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'role', title: 'Role', type: 'string' }),
          ],
          preview: { select: { title: 'name', subtitle: 'role' } },
        }),
      ],
    }),
  ],
  preview: { select: { title: 'title' } },
})
