import { utgaveBySlugQuery, type Utgave } from "@/lib/utgave.query";
import PdfFlipbookClient from "./PdfFlipbookClient";
import {client} from "@/lib/sanity.client";

type PageProps = {
    params: Promise<{ slug: string }>;
};

function formatNorwegianMonthYear(dateValue?: string | null): string {
    if (!dateValue) return "";
    const parsed = new Date(dateValue);
    if (Number.isNaN(parsed.getTime())) return dateValue;

    return parsed.toLocaleDateString("nb-NO", {
        month: "long",
        year: "numeric",
    });
}

export default async function Page({ params }: PageProps) {
    const { slug } = await params; // ✅ unwrap the Promise

    if (!slug) {
        return (
            <main style={{ padding: 24, fontFamily: "system-ui" }}>
                Mangler slug i URL.
            </main>
        );
    }

    const utgave = await client.fetch<Utgave | null>(utgaveBySlugQuery, {
        slug,
    });

    if (!utgave?.pdfUrl) {
        return (
            <main style={{ padding: 24, fontFamily: "system-ui" }}>
                Fant ingen PDF for slug: <b>{slug}</b>
            </main>
        );
    }

    const dateLabel = formatNorwegianMonthYear(utgave.date);
    const subtitleParts = [utgave.redaktor, dateLabel].filter(Boolean);
    const subtitle = subtitleParts.join(" • ");

    return (
        <PdfFlipbookClient
            pdfUrl={utgave.pdfUrl}
            title={utgave.title}
            subtitle={subtitle}
        />
    );
}
