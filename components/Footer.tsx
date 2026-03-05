import { client } from '@/lib/sanity.client'
import { FOOTER_QUERY } from '@/lib/sanity.queries'
import Link from "next/link";

type FooterLink = {
    _key: string
    label: string
    href: string
}

type FooterData = {
    copyright?: string
    links?: FooterLink[]
}

export default async function Footer() {
    const data: FooterData = await client.fetch(FOOTER_QUERY)

    return (
        <footer className="mt-12">
            <div className="container mx-auto py-6 px-4 text-sm flex flex-wrap gap-4 items-center justify-between">
                <div>{data?.copyright ?? '© Sneii'}</div>
                <Link href="/sanity">Studio</Link>

                <ul className="flex gap-4">
                    {data?.links?.map((l) => (
                        <li key={l._key}>
                            <a className="underline" href={l.href} target="_blank" rel="noreferrer">
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    )
}

