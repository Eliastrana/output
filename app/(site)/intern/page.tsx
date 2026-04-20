import Image from 'next/image'
import { client } from '@/lib/sanity.client'
import { INTERN_QUERY } from '@/lib/sanity.queries'
import { makeImageUrl } from '@/lib/sanity.image'
import OpenFormButton from '@/components/OpenFormButton'

export default async function Page () {
  const data = await client.fetch(INTERN_QUERY)
  const urlFor = makeImageUrl(client)
  const title = data?.title
  const body = data?.body
  const imageUrl = data?.image ? urlFor(data.image).width(1200).height(1500).fit('crop').url() : '/output_logo.webp'
  const formButtonText = data?.formButtonText ?? data?.ctaTitle ?? 'Meld deg på'
  const formUrl = data?.formUrl ?? data?.ctaUrl

  return (
    <section className="container mx-auto mt-20">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_420px] gap-10 items-start">
        <div className="space-y-8">
          <h1 className="text-3xl font-bold">{title}</h1>

          <article className="whitespace-pre-line leading-relaxed max-w-3xl">{body}</article>

          <div className="pt-2">
            {formUrl ? (
              <OpenFormButton href={formUrl} label={formButtonText} />
            ) : (
              <h2 className="text-2xl font-bold">{formButtonText}</h2>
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
