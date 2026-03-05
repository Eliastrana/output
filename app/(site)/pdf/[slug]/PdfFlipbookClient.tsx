"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

type Props = {
    pdfUrl: string;
    title: string;
    subtitle?: string;
};

// Load the actual viewer only in the browser (prevents DOMMatrix error)
const PdfFlipbookInner = dynamic(() => import("./PdfFlipbookInner"), {
    ssr: false,
    loading: () => (
        <main className="min-h-screen px-6 py-8">
            <div className="mx-auto w-full max-w-6xl">
                <div className="text-sm text-black/60">Loading PDF viewer…</div>
            </div>
        </main>
    ),
});

const PdfScrollViewer = dynamic(() => import("./PdfScrollViewer"), {
    ssr: false,
    loading: () => (
        <main className="min-h-screen px-6 py-8">
            <div className="mx-auto w-full max-w-6xl">
                <div className="text-sm text-black/60">Loading PDF viewer…</div>
            </div>
        </main>
    ),
});

export default function PdfFlipbookClient(props: Props) {
    const [isMobile, setIsMobile] = useState<boolean | null>(null);

    useEffect(() => {
        const media = window.matchMedia("(max-width: 767px)");
        const onChange = () => setIsMobile(media.matches);

        onChange();
        media.addEventListener("change", onChange);
        return () => media.removeEventListener("change", onChange);
    }, []);

    if (isMobile === null) {
        return (
            <main className="min-h-screen px-6 py-8">
                <div className="mx-auto w-full max-w-6xl">
                    <div className="text-sm text-black/60">Loading PDF viewer…</div>
                </div>
            </main>
        );
    }

    return isMobile ? <PdfScrollViewer {...props} /> : <PdfFlipbookInner {...props} />;
}
