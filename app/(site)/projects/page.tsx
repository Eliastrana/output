import { client } from '@/lib/sanity.client'
import { PROJECTS_QUERY } from '@/lib/sanity.queries'
import Link from 'next/link'

export default async function Page () {
  const projects = await client.fetch(PROJECTS_QUERY)
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Projects</h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {projects?.map((p: any) => (
          <li key={p._id} className="border rounded-2xl p-4">
            <div className="font-semibold">{p.title}</div>
            {p.description && <p className="text-sm mt-1">{p.description}</p>}
            {p.slug?.current && (
              <Link className="text-blue-600 underline mt-2 inline-block" href={'/projects/' + p.slug.current}>
                View
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
