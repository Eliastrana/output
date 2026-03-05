import Link from "next/link";
import Image from "next/image";
import { utgaverListQuery, type UtgaveListItem } from "@/lib/utgaver.query";
import { client } from "@/lib/sanity.client";
import { makeImageUrl } from "@/lib/sanity.image";

function formatDate(isoDate: string): string {
    const [y, m, d] = isoDate.split("-").map((x) => Number(x));
    if (!y || !m || !d) return isoDate;

    return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("nb-NO", {
        year: "numeric",
        month: "long",
    });
}

type Props = {
    className?: string;
    limit?: number;
};

export default async function UtgaverGrid({ className, limit }: Props) {
    const items = await client.fetch<UtgaveListItem[]>(utgaverListQuery);
    const shown = typeof limit === "number" ? items.slice(0, limit) : items;

    const urlFor = makeImageUrl(client);

    return (
        <section className={className}>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {shown.map((item) => {
                    const img =
                        item.coverImage?.asset?._ref
                            ? urlFor(item.coverImage)
                                .width(900)
                                .height(1200)
                                .fit("crop")
                                .url()
                            : null;

                    return (
                        <Link
                            key={item._id}
                            href={`/utgaver/${item.slug}`}
                            className="group block"
                        >
                            <div className="relative aspect-[3/4] overflow-hidden ">
                                {img ? (
                                    <Image
                                        src={img}
                                        alt={item.coverImage.alt ?? item.title}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                                        priority={false}
                                    />
                                ) : (
                                    <div className="grid h-full w-full place-items-center text-sm text-white/70">
                                        No cover image
                                    </div>
                                )}
                            </div>

                            <div className="mt-3 grid gap-1">
                                <div className="text-sm font-semibold leading-tight ">
                                    {item.title}
                                </div>
                                <div className="text-xs">
                                    {formatDate(item.date)}
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}