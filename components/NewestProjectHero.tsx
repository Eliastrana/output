import Link from "next/link";
import Image from "next/image";
import { client } from "@/lib/sanity.client";
import { makeImageUrl } from "@/lib/sanity.image";
import {NewestUtgave, newestUtgaveQuery} from "@/lib/newestproject.query";


function formatDate(iso: string | null): string {
    if (!iso) return "";
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return iso;
    return dt.toLocaleDateString("nb-NO", {
        year: "numeric",
        month: "long",
    });
}

export default async function NewestUtgaveHero() {
    const utgave = await client.fetch<NewestUtgave | null>(newestUtgaveQuery);
    if (!utgave) return null;
    const urlFor = makeImageUrl(client);
    const heroImage = utgave.forsidebilde ?? utgave.coverImage;

    const img = heroImage
        ? urlFor(heroImage).width(2000).height(1000).fit("crop").url()
        : null;

    const href = `/utgaver/${utgave.slug}`;

    return (
        <section className="space-y-4">
            <div className="flex items-end justify-between gap-4">
                <div className="space-y-1">
                    <div className="text-xs uppercase tracking-wide text-black/60">
                        Nyeste utgave
                    </div>
                    <h2 className="text-2xl font-semibold leading-tight sm:text-3xl">
                        {utgave.title}
                    </h2>
                    {utgave.date ? (
                        <div className="text-sm text-black/60">{formatDate(utgave.date)}</div>
                    ) : null}
                </div>

            </div>

            <Link href={href} className="group block">
                <div className="relative overflow-hidden">
                    <div className="relative aspect-2/1 w-full">
                        {img ? (
                            <Image
                                src={img}
                                alt={utgave.title}
                                fill
                                sizes="(max-width: 768px) 100vw, 2000px"
                                className="object-cover transition-transform duration-300 "
                                priority
                            />
                        ) : (
                            <div className="grid h-full w-full place-items-center text-sm text-black/60">
                                No cover image
                            </div>
                        )}
                    </div>

                    <div className="py-5 sm:py-7">
                        {utgave.description ? (
                            <p className="max-w-3xl text-sm leading-relaxed text-black/70 sm:text-base">
                                {utgave.description}
                            </p>
                        ) : null}

                        <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
                            Se utgave{" "}
                            <span className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
                        </div>
                    </div>
                </div>
            </Link>
        </section>
    );
}