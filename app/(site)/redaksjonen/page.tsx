import { client } from '@/lib/sanity.client'
import { REDAKSJONEN_QUERY } from '@/lib/sanity.queries'

type Medlem = {
  _key: string
  name: string
  role?: string
}

type RedaksjonenPageData = {
  title?: string
  medlemmer?: Medlem[]
}

export default async function Page () {
  const data = await client.fetch<RedaksjonenPageData | null>(REDAKSJONEN_QUERY)

  return (
    <section className="container mx-auto mt-20 space-y-8 min-h-[60vh]">
      <h1 className="text-3xl font-bold">{data?.title ?? 'Redaksjonen'}</h1>

      <ul className="grid grid-cols-1 sm:grid-cols-4 gap-6 space-y-20 mt-20">
        {data?.medlemmer?.map((medlem) => (
          <li key={medlem._key} className="text-center p-4">
            <div className="font-semibold text-2xl">{medlem.name}</div>
            {medlem.role && <div className="opacity-70 mt-2">{medlem.role}</div>}
          </li>
        ))}
      </ul>
    </section>
  )
}
