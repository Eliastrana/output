import { defineType, defineField } from 'sanity'
import { CogIcon } from '@sanity/icons'

export default defineType({
  name: 'footer',
  title: 'Footer (singleton)',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({ name: 'copyright', type: 'string', initialValue: '© Sneii' }),
    defineField({ name: 'facebookUrl', title: 'Facebook URL', type: 'url' }),
    defineField({ name: 'instagramUrl', title: 'Instagram URL', type: 'url' }),
    defineField({
      name: 'links',
      title: 'Links',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', type: 'string', validation: (r) => r.required() },
          { name: 'href', type: 'url', validation: (r) => r.required() },
        ],
      }],
    }),
  ],
  preview: { select: { title: 'copyright' } },
})
