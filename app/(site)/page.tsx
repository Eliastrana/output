import UtgaverGrid from "@/components/UtgaverGrid";
import NewestProjectHero from "@/components/NewestProjectHero";

export default async function Page() {
    return (
        <section className="container mx-auto mt-20 space-y-8">

            <NewestProjectHero />

            <UtgaverGrid limit={12} />

        </section>
    )
}

