"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
const PDF_OPTIONS = {
    wasmUrl: "/wasm/",
    cMapUrl: "/cmaps/",
    cMapPacked: true,
    standardFontDataUrl: "/standard_fonts/",
    isOffscreenCanvasSupported: false,
};

type Props = {
    pdfUrl: string;
    title: string;
    subtitle?: string;
};

type PdfDocumentProxy = {
    numPages: number;
};

function clamp(n: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, n));
}

export default function PdfScrollViewer({ pdfUrl, title, subtitle }: Props) {
    const pagesRef = useRef<HTMLDivElement | null>(null);
    const [numPages, setNumPages] = useState<number>(0);
    const [pageWidth, setPageWidth] = useState<number>(360);
    const [dpr, setDpr] = useState<number>(1.5);
    const [docError, setDocError] = useState(false);

    const safePdfUrl = useMemo(() => pdfUrl, [pdfUrl]);

    const Spinner = ({ label, large = false }: { label: string; large?: boolean }) => (
        <div className={`flex items-center gap-3 text-black/60 ${large ? "text-base" : "text-sm"}`}>
            <span
                className={`animate-spin rounded-full border-black/20 border-t-black/70 ${
                    large ? "h-10 w-10 border-4" : "h-5 w-5 border-2"
                }`}
            />
            {label}
        </div>
    );

    useEffect(() => {
        const raw = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
        setDpr(clamp(raw, 1, 2));
    }, []);

    useEffect(() => {
        const el = pagesRef.current;
        if (!el) return;

        let raf = 0;
        const ro = new ResizeObserver(() => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                const w = clamp(el.clientWidth, 240, 1000);
                setPageWidth(w);
            });
        });

        ro.observe(el);
        return () => {
            cancelAnimationFrame(raf);
            ro.disconnect();
        };
    }, []);

    return (
        <main className="min-h-screen px-4 py-6">
            <div className="mx-auto w-full max-w-3xl">
                <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                        <div className="text-sm font-semibold leading-tight">{title}</div>
                        {subtitle ? <div className="mt-1 text-xs text-black/60">{subtitle}</div> : null}
                    </div>
                    <a
                        href={pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        download
                        className="inline-flex items-center gap-2 bg-neutral-950 text-neutral-50 hover:bg-neutral-900 border px-4 py-2 text-sm font-medium whitespace-nowrap"
                    >
                        Last ned PDF
                    </a>
                </div>

                <div ref={pagesRef} className="mx-auto w-full">
                    {docError ? (
                        <div className="space-y-3">
                            <div className="text-sm text-black/70">PDF-visning i appen feilet. Viser innebygd visning i stedet.</div>
                            <iframe src={safePdfUrl} title={title} className="h-[78vh] w-full border" />
                            <a href={safePdfUrl} target="_blank" rel="noreferrer" className="inline-block text-sm underline">
                                Åpne PDF i ny fane
                            </a>
                        </div>
                    ) : (
                        <Document
                            file={safePdfUrl}
                            options={PDF_OPTIONS}
                            onLoadSuccess={(doc: PdfDocumentProxy) => setNumPages(doc.numPages)}
                            onLoadError={() => setDocError(true)}
                            loading={
                                <div className="flex min-h-[70vh] items-center justify-center">
                                    <Spinner label="Laster PDF..." large />
                                </div>
                            }
                            error={<div className="text-sm text-black/60">Kunne ikke laste PDF.</div>}
                        >
                            {numPages > 0
                                ? Array.from({ length: numPages }, (_, i) => {
                                      const pageNumber = i + 1;
                                      return (
                                          <div key={pageNumber} className="mb-6 overflow-hidden">
                                              <Page
                                                  pageNumber={pageNumber}
                                                  width={pageWidth}
                                                  devicePixelRatio={dpr}
                                                  renderTextLayer={false}
                                                  renderAnnotationLayer={false}
                                                  loading={
                                                      <div className="flex min-h-[50vh] items-center justify-center">
                                                          <Spinner label="Laster side..." large />
                                                      </div>
                                                  }
                                              />
                                          </div>
                                      );
                                  })
                                : null}
                        </Document>
                    )}
                </div>
            </div>

            <style jsx global>{`
                .react-pdf__Page {
                    margin: 0 !important;
                    display: flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                    background: transparent !important;
                }
                .react-pdf__Page__canvas {
                    display: block !important;
                    margin: 0 !important;
                    background: transparent !important;
                    max-width: 100% !important;
                    height: auto !important;
                }
                canvas {
                    display: block;
                }
            `}</style>
        </main>
    );
}
