import { client } from '@/lib/sanity.client'
import { ABOUT_QUERY } from '@/lib/sanity.queries'

type Employee = {
  _id: string
  name: string
  role?: string
  bio?: string
}

type AboutPageData = {
  title?: string
  body?: string
  employees?: Employee[]
}

export default async function Page () {
  const data = await client.fetch<AboutPageData | null>(ABOUT_QUERY)
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">{data?.title ?? 'About'}</h1>
      {data?.body && <p className="max-w-prose">{data.body}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {data?.employees?.map((employee) => (
          <div key={employee._id} className="border rounded-2xl p-4">
            <div className="font-semibold">{employee.name}</div>
            {employee.role && <div className="opacity-70">{employee.role}</div>}
            {employee.bio && <p className="mt-2 text-sm">{employee.bio}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
