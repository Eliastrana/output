import { client } from '@/lib/sanity.client'
import { ABOUT_QUERY } from '@/lib/sanity.queries'

export default async function Page () {
  const data = await client.fetch(ABOUT_QUERY)
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">{data?.title ?? 'About'}</h1>
      {data?.body && <p className="max-w-prose">{data.body}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {data?.employees?.map((e: any) => (
          <div key={e._id} className="border rounded-2xl p-4">
            <div className="font-semibold">{e.name}</div>
            {e.role && <div className="opacity-70">{e.role}</div>}
            {e.bio && <p className="mt-2 text-sm">{e.bio}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
