import { client } from '@/lib/sanity.client'
import { PROJECTS_QUERY } from '@/lib/sanity.queries'
import Link from 'next/link'

type ProjectSummary = {
  _id: string
  title: string
  description?: string
  slug?: {
    current?: string
  }
}

export default async function Page () {
  const projects = await client.fetch<ProjectSummary[]>(PROJECTS_QUERY)
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Prosjekter</h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {projects.map((project) => (
          <li key={project._id} className="border rounded-2xl p-4">
            <div className="font-semibold">{project.title}</div>
            {project.description && <p className="text-sm mt-1">{project.description}</p>}
            {project.slug?.current && (
              <Link className="text-blue-600 underline mt-2 inline-block" href={'/projects/' + project.slug.current}>
                Se prosjekt
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
