import Link from 'next/link'
import Image from 'next/image'
import { client } from '@/lib/sanity.client'
import { INTERN_QUERY } from '@/lib/sanity.queries'
import { makeImageUrl } from '@/lib/sanity.image'

export default async function Page () {
  const data = await client.fetch(INTERN_QUERY)
  const urlFor = makeImageUrl(client)
  const title = data?.title
  const body = data?.body
  const imageUrl = data?.image ? urlFor(data.image).width(1200).height(1500).fit('crop').url() : '/output_logo.webp'
  const contactEmail = data?.contactEmail
  const contactEmailLabel = data?.contactEmailLabel ?? 'Meld deg på:'

  return (
    <section className="container mx-auto mt-20">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_420px] gap-10 items-start">
        <div className="space-y-8">
          <h1 className="text-3xl font-bold">{title}</h1>

          <article className="whitespace-pre-line leading-relaxed max-w-3xl">{body}</article>

          <div className="pt-2">
            {contactEmail ? (
              <div className="space-y-2">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-black/55">{contactEmailLabel}</p>
                <Link
                  href={`mailto:${contactEmail}`}
                  className="inline-block text-2xl font-semibold underline decoration-black/25 underline-offset-4 transition-opacity hover:opacity-70"
                >
                  {contactEmail}
                </Link>
              </div>
            ) : (
              <h2 className="text-2xl font-bold">{contactEmailLabel}</h2>
            )}
          </div>
        </div>

        <div className="relative w-full aspect-square overflow-hidden">
          <Image src={imageUrl} alt={title} fill sizes="(max-width: 768px) 100vw, 420px" className="object-cover" />
        </div>
      </div>
    </section>
  )
}
