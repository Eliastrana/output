"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
const PDF_OPTIONS = { wasmUrl: "/wasm/" };

type Props = {
    pdfUrl: string;
    title: string;
    subtitle?: string;
};

type FlipController = {
    flipNext: () => void;
    flipPrev: () => void;
    getCurrentPageIndex: () => number;
};

type FlipBookHandle = {
    pageFlip: () => FlipController;
};

function clamp(n: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, n));
}

type FlipPage =
    | { kind: "empty"; key: string }
    | { kind: "pdf"; pageNumber: number; key: string };

function makeFlipPages(numPages: number): FlipPage[] {
    const pages: FlipPage[] = [{ kind: "empty", key: "empty-start" }];

    for (let p = 1; p <= numPages; p++) {
        pages.push({ kind: "pdf", pageNumber: p, key: `pdf-${p}` });
    }

    if (pages.length % 2 !== 0) pages.push({ kind: "empty", key: "empty-end" });

    return pages;
}

type PdfDocumentProxy = {
    numPages: number;
    getPage: (pageNumber: number) => Promise<PdfPageProxy>;
};

type PdfPageProxy = {
    getViewport: (options: { scale: number }) => { width: number; height: number };
};

export default function PdfFlipbookInner({ pdfUrl, title, subtitle }: Props) {
    const viewportRef = useRef<HTMLDivElement | null>(null);
    const flipRef = useRef<FlipBookHandle | null>(null);

    const [numPages, setNumPages] = useState<number>(0);
    const [renderedPages, setRenderedPages] = useState<number[]>([]);
    const [pageState, setPageState] = useState({ current: 1, total: 1 });

    const [pageBase, setPageBase] = useState<{ w: number; h: number } | null>(null);
    const [pageRatio, setPageRatio] = useState<number>(297 / 210);

    const [dims, setDims] = useState<{ pageW: number; pageH: number }>({
        pageW: 520,
        pageH: Math.round(520 * (297 / 210)),
    });

    const [dpr, setDpr] = useState<number>(1.5);

    const SPREAD_PAD = 16;

    const safePdfUrl = useMemo(() => pdfUrl, [pdfUrl]);
    const flipPages = useMemo(() => makeFlipPages(numPages), [numPages]);
    const isViewerReady = numPages > 0 && renderedPages.length >= numPages;

    useEffect(() => {
        const raw = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
        setDpr(clamp(raw, 1, 2));
    }, []);

    useEffect(() => {
        const el = viewportRef.current;
        if (!el) return;

        let raf = 0;

        const ro = new ResizeObserver(() => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                const outerW = clamp(el.clientWidth, 320, 2600);
                const outerH = clamp(el.clientHeight, 420, 1800);

                const availW = Math.max(0, outerW - SPREAD_PAD * 2);
                const availH = Math.max(0, outerH - SPREAD_PAD * 2);

                let pageW = Math.floor(availW / 2);
                let pageH = Math.floor(pageW * pageRatio);

                if (pageH > availH) {
                    pageH = availH;
                    pageW = Math.floor(pageH / pageRatio);
                }

                pageW = clamp(pageW, 240, 1600);
                pageH = clamp(pageH, 240, 2000);

                setDims({ pageW, pageH });
            });
        });

        ro.observe(el);
        return () => {
            cancelAnimationFrame(raf);
            ro.disconnect();
        };
    }, [pageRatio]);

    const onDocLoadSuccess = async (doc: PdfDocumentProxy) => {
        setRenderedPages([]);
        setNumPages(doc.numPages);
        setPageState({ current: 1, total: doc.numPages });

        const page = await doc.getPage(1);
        const viewport = page.getViewport({ scale: 1 });

        if (viewport.width > 0 && viewport.height > 0) {
            setPageBase({ w: viewport.width, h: viewport.height });
            setPageRatio(viewport.height / viewport.width);
        }
    };

    const goPrev = () => flipRef.current?.pageFlip().flipPrev();
    const goNext = () => flipRef.current?.pageFlip().flipNext();

    const pageScale =
        pageBase?.w && pageBase?.h
            ? Math.min(dims.pageW / pageBase.w, dims.pageH / pageBase.h)
            : 1;

    const markPageRendered = (pageNumber: number) => {
        setRenderedPages((current) => {
            if (current.includes(pageNumber)) return current;
            return [...current, pageNumber];
        });
    };

    const Placeholder = () => (
        <div className="h-full w-full grid place-items-center text-xs text-black/50">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/20 border-t-black/70" />
        </div>
    );

    return (
        <main className="min-h-screen px-6 py-8">
            <div className="mx-auto w-full max-w-6xl">
                <div className="mx-auto w-full" style={{ height: "min(92vh, 1100px)" }}>
                    <div className="grid h-full grid-cols-[auto_1fr_auto] items-center gap-4 sm:gap-6">
                        <button
                            type="button"
                            aria-label="Previous page"
                            onClick={goPrev}
                            disabled={!isViewerReady}
                            className="cursor-pointer disabled:opacity-40"
                        >
                            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>

                        <div ref={viewportRef} className="relative flex h-full items-center justify-center overflow-hidden">
                            {!isViewerReady ? (
                                <div className="absolute inset-0 z-10 grid place-items-center bg-[var(--background)]/85">
                                    <div className="flex items-center gap-3 text-sm text-black/70">
                                        <span className="h-6 w-6 animate-spin rounded-full border-2 border-black/20 border-t-black/70" />
                                        Klargjør PDF...
                                    </div>
                                </div>
                            ) : null}
                            <Document
                                file={safePdfUrl}
                                options={PDF_OPTIONS}
                                onLoadSuccess={onDocLoadSuccess}
                                loading={<Placeholder />}
                                error={<div className="text-sm text-black/60">Kunne ikke laste PDF.</div>}
                            >
                                {numPages > 0 ? (
                                    <div
                                        className={`h-full w-full flex items-center justify-center transition-opacity duration-200 ${
                                            isViewerReady ? "opacity-100" : "opacity-0"
                                        }`}
                                        style={{ padding: SPREAD_PAD }}
                                    >
                                        <HTMLFlipBook
                                            width={dims.pageW}
                                            height={dims.pageH}
                                            ref={flipRef}
                                            size="fixed"
                                            minWidth={240}
                                            maxWidth={1600}
                                            minHeight={240}
                                            maxHeight={2000}
                                            flippingTime={500}
                                            drawShadow={false}
                                            showCover={false}
                                            usePortrait={false}
                                            mobileScrollSupport={true}
                                            startPage={1}
                                            style={{}}
                                            startZIndex={0}
                                            autoSize={false}
                                            maxShadowOpacity={0}
                                            clickEventForward={true}
                                            useMouseEvents={true}
                                            swipeDistance={30}
                                            showPageCorners={false}
                                            disableFlipByClick={false}
                                            onFlip={() => {
                                                const idx = flipRef.current?.pageFlip().getCurrentPageIndex() ?? 0;
                                                const pdfPage = clamp(idx, 1, numPages);
                                                setPageState((s) => ({ ...s, current: pdfPage }));
                                            }}
                                            className="select-none"
                                        >
                                            {flipPages.map((p) => {
                                                if (p.kind === "empty") return <div key={p.key} className="h-full w-full" />;

                                                return (
                                                    <div
                                                        key={p.key}
                                                        className="h-full w-full flex items-center justify-center overflow-hidden"
                                                    >
                                                        <Page
                                                            pageNumber={p.pageNumber}
                                                            scale={pageScale}
                                                            devicePixelRatio={dpr}
                                                            renderTextLayer={false}
                                                            renderAnnotationLayer={false}
                                                            loading={<Placeholder />}
                                                            onRenderSuccess={() => markPageRendered(p.pageNumber)}
                                                            key={`${p.pageNumber}-${dims.pageW}-${dims.pageH}-${pageScale.toFixed(4)}`}
                                                        />
                                                    </div>
                                                );
                                            })}
                                        </HTMLFlipBook>
                                    </div>
                                ) : null}
                            </Document>
                        </div>

                        <button
                            type="button"
                            aria-label="Next page"
                            onClick={goNext}
                            disabled={!isViewerReady}
                            className="cursor-pointer disabled:opacity-40"
                        >
                            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="mt-6 flex max-w-6xl items-start justify-between gap-4">
                    <div className="max-w-3xl">
                        <div className="text-sm font-semibold leading-tight">{title}</div>
                        {subtitle ? <div className="mt-1 text-xs text-black/60">{subtitle}</div> : null}
                        <div className="mt-3 text-xs text-black/60">
                            Side {pageState.current} / {pageState.total}
                        </div>
                    </div>
                    <a
                        href={pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        download
                        className="inline-flex items-center gap-2 bg-neutral-950 text-neutral-50 hover:bg-neutral-900  border px-4 py-2 text-sm font-medium whitespace-nowrap"
                    >
                        Last ned PDF
                    </a>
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
                }
                canvas {
                    display: block;
                }
            `}</style>
        </main>
    );
}
