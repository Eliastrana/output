import UtgaverGrid from "@/components/UtgaverGrid";

export default async function Page() {
    return (
        <section className="container mx-auto mt-20  space-y-8">

            <UtgaverGrid limit={12} />

        </section>
    )
}

