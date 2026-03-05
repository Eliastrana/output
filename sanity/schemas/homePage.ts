import { defineType, defineField } from 'sanity'
import { HomeIcon } from '@sanity/icons'

export default defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({ name: 'title', type: 'string', initialValue: 'Welcome' }),
    defineField({ name: 'intro', type: 'text' }),
  ],
  preview: { select: { title: 'title' } },
})
