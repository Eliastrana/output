import { defineType, defineField } from 'sanity'
import { UsersIcon } from '@sanity/icons'

const defaultBody = `Har du en forfatterspire inne i deg? En designer kanskje? Eller en ide du ønsker å få på trykk?

Vi i Output er alltid åpne for nye interne. Hos oss er det mulig å bidra i akkurat den grad man selv ønsker. En utgave består av mye forskjellig. Så, om du liker å skrive, ta bilder, illustrere, designe, korrekturlese, eller å planlegge sosiale sammenkomster,  har vi alltisdsplass til deg og din lidenskap.

Igjennom semesteret holder vi koselige og sosiale skrivekvelder, og andre arrangementer hvor det ofte blir servert mat og drikke.

Output er et lavterskel tilbud, og en fin måte for studenter med alle mulige interesser til å bli kjent med foreningslivet.`

export default defineType({
  name: 'internPage',
  title: 'Intern Page',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', initialValue: 'Output søker input' }),
    defineField({ name: 'body', title: 'Body', type: 'text', rows: 14, initialValue: defaultBody }),
    defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'formButtonText',
      title: 'Form button text',
      type: 'string',
      description: 'Text shown on the button that opens the signup form.',
      initialValue: 'Meld deg på',
    }),
    defineField({
      name: 'formUrl',
      title: 'Form URL',
      type: 'url',
      description: 'Link to the form opened when the button is clicked.',
    }),
    defineField({ name: 'ctaTitle', title: 'Legacy CTA title', type: 'string', hidden: true }),
    defineField({ name: 'ctaUrl', title: 'Legacy CTA URL', type: 'url', hidden: true }),
  ],
  preview: { select: { title: 'title', subtitle: 'formButtonText' } },
})
