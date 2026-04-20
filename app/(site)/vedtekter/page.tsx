import { client } from '@/lib/sanity.client'
import { VEDTEKTER_QUERY } from '@/lib/sanity.queries'
import VedtekterContent from '@/components/VedtekterContent'


export default async function Page () {
  const data = await client.fetch(VEDTEKTER_QUERY)

  return (
    <section className="container mx-auto mt-20 space-y-8">
      <h1 className="text-3xl font-bold">{data?.title ?? 'Vedtekter for IFI Avis'}</h1>
      <p className="opacity-70">Sist oppdatert: {data?.lastUpdated ?? '4. april 2018'}</p>
      <article className="max-w-5xl">
        <VedtekterContent body={data?.body} />
      </article>
    </section>
  )
}
