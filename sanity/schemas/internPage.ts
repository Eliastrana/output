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
    defineField({ name: 'ctaTitle', title: 'CTA title', type: 'string', initialValue: 'Meld deg inn' }),
    defineField({ name: 'ctaUrl', title: 'CTA URL', type: 'url' }),
  ],
  preview: { select: { title: 'title', subtitle: 'ctaTitle' } },
})
