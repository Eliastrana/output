import Link from "next/link";
import ColorBends from "@/components/ColorBends";

type FooterLink = {
    _key: string
    label: string
    href: string
}

type FooterData = {
    copyright?: string
    facebookUrl?: string
    instagramUrl?: string
    links?: FooterLink[]
}

type FooterProps = {
    data?: FooterData | null
}

function FacebookIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
            <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V9c0-.9.3-1.5 1.6-1.5h1.7V4.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.2v2.3H8V14h2.4v8h3.1z" />
        </svg>
    )
}

function InstagramIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 translate-y-[1px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
            <circle cx="12" cy="12" r="4.25" />
            <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
        </svg>
    )
}

function SocialIcons({ facebookUrl, instagramUrl }: { facebookUrl?: string; instagramUrl?: string }) {
    if (!facebookUrl && !instagramUrl) return null;

    return (
        <div className="flex items-center justify-center gap-3">
            {facebookUrl ? (
                <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="inline-flex h-12 w-12 items-center justify-center transition-opacity hover:opacity-75"
                >
                    <FacebookIcon />
                </a>
            ) : null}
            {instagramUrl ? (
                <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="inline-flex h-12 w-12 items-center justify-center transition-opacity hover:opacity-75"
                >
                    <InstagramIcon />
                </a>
            ) : null}
        </div>
    )
}

export default function Footer({ data }: FooterProps) {

    return (
        <footer className="relative sm:mt-40 mt-20 h-[500px] overflow-hidden bg-neutral-950 text-neutral-50 flex items-end">
            <ColorBends
                colors={["#ff5c7a", "#8a5cff", "#00ffd1"]}
                rotation={0}
                speed={0.2}
                scale={1}
                frequency={1}
                warpStrength={1}
                mouseInfluence={1}
                parallax={0.5}
                noise={0.1}
                transparent
                autoRotate={0}
                className="pointer-events-none"
                style={{ position: "absolute", inset: 0 }}
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/55 to-black/25" />

            <div className="relative z-10 container mx-auto py-8 px-4 text-sm">
                <div className="flex items-center justify-center gap-6 whitespace-nowrap overflow-x-auto">
                    <SocialIcons facebookUrl={data?.facebookUrl} instagramUrl={data?.instagramUrl} />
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
            </div>
        </footer>
    )
}
