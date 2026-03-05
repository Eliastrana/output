"use client";

import { useEffect, useMemo, useRef, useState } from "react";

declare global {
    interface Window {
        NutrientViewer?: {
            load: (config: any) => Promise<any>;
            unload: (container: any) => void;
        };
        jQuery?: any;
        $?: any;
    }
}

function waitFor(cond: () => boolean, timeoutMs = 15000, intervalMs = 50) {
    return new Promise<void>((resolve, reject) => {
        const start = Date.now();
        const tick = () => {
            if (cond()) return resolve();
            if (Date.now() - start > timeoutMs) {
                return reject(new Error("Timed out waiting for scripts to be ready."));
            }
            setTimeout(tick, intervalMs);
        };
        tick();
    });
}

function loadBufferIntoCanvas(buffer: ArrayBuffer, canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const imageView = new Uint8Array(buffer);
    const imageData = ctx.createImageData(canvas.width, canvas.height);
    imageData.data.set(imageView);
    ctx.putImageData(imageData, 0, 0);
}

export default function PdfFlipbookPage() {
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const hiddenViewerRef = useRef<HTMLDivElement | null>(null);
    const magazineRef = useRef<HTMLDivElement | null>(null);
    const instanceRef = useRef<any>(null);
    const initializedRef = useRef(false);

    const [pageState, setPageState] = useState({ current: 1, total: 1 });

    const pdfUrl = useMemo(() => "/in5550.pdf", []);

    useEffect(() => {
        let destroyed = false;

        const init = async () => {
            if (initializedRef.current) return;
            initializedRef.current = true;

            await waitFor(
                () =>
                    !!window.NutrientViewer &&
                    !!window.jQuery &&
                    !!window.jQuery.fn &&
                    !!window.jQuery.fn.turn
            );

            if (destroyed) return;

            const wrapper = wrapperRef.current;
            const hidden = hiddenViewerRef.current;
            const magazine = magazineRef.current;
            if (!wrapper || !hidden || !magazine) return;

            // Make sure we don’t keep old instances around (important in dev/fast refresh)
            try {
                window.NutrientViewer?.unload(hidden);
            } catch {
                // ignore
            }

            // Load Nutrient headlessly (we render pages to canvas ourselves).
            // Nutrient supports rendering pages as ArrayBuffer via renderPageAsArrayBuffer. :contentReference[oaicite:3]{index=3}
            const instance = await window.NutrientViewer!.load({
                container: hidden,
                document: pdfUrl,
                headless: true,
                // Optional:
                // licenseKey: process.env.NEXT_PUBLIC_NUTRIENT_LICENSE_KEY,
            });

            if (destroyed) return;

            instanceRef.current = instance;

            // Clear previous canvases
            magazine.innerHTML = "";

            const dpr = window.devicePixelRatio || 1;

            const first = instance.pageInfoForIndex(0);
            const ratio = first.height / first.width;
            const total = instance.totalPageCount as number;
            setPageState({ current: 1, total });

            // Fit-to-wrapper sizing
            const padding = 24;
            const availW = Math.max(320, wrapper.clientWidth - padding * 2);
            const availH = Math.max(420, wrapper.clientHeight - padding * 2);

            // Decide single vs double spread (same idea as Nutrient’s flipbook sample) :contentReference[oaicite:4]{index=4}
            const wrapperHW = availH / availW;
            const isDouble = wrapperHW < ratio / 2;

            const perPageCssW = isDouble
                ? Math.min(availW / 2, availH / ratio)
                : Math.min(availW, availH / ratio);

            const perPageCssH = perPageCssW * ratio;

            const magazineCssW = isDouble ? perPageCssW * 2 : perPageCssW;
            const magazineCssH = perPageCssH;

            magazine.style.width = `${magazineCssW}px`;
            magazine.style.height = `${magazineCssH}px`;
            magazine.style.display = "none";

            // Render every page to a canvas
            for (let pageIndex = 0; pageIndex < total; pageIndex++) {
                const canvas = document.createElement("canvas");

                const renderPxW = Math.max(1, Math.round(perPageCssW * dpr));
                const renderPxH = Math.max(1, Math.round(renderPxW * ratio));

                canvas.width = renderPxW;
                canvas.height = renderPxH;

                canvas.style.width = `${perPageCssW}px`;
                canvas.style.height = `${perPageCssH}px`;

                magazine.appendChild(canvas);

                instance
                    .renderPageAsArrayBuffer({ width: canvas.width }, pageIndex)
                    .then((buf: ArrayBuffer) => {
                        if (!destroyed) loadBufferIntoCanvas(buf, canvas);
                    });
            }

            // Init turn.js
            const $ = window.jQuery!;
            $(magazine)
                .turn({
                    display: isDouble ? "double" : "single",
                    width: magazineCssW,
                    height: magazineCssH,
                    autoCenter: true,
                    acceleration: true,
                    gradients: true,
                })
                .bind("turn", (_evt: any, page: number) => {
                    setPageState((s) => ({ ...s, current: page }));
                })
                .fadeIn();

            // Keyboard support (optional)
            const onKey = (e: KeyboardEvent) => {
                if (e.key === "ArrowLeft") $("#magazine").turn("previous");
                if (e.key === "ArrowRight") $("#magazine").turn("next");
            };
            window.addEventListener("keydown", onKey);

            // Cleanup keyboard listener when we cleanup effect
            (init as any)._onKey = onKey;
        };

        init().catch(console.error);

        return () => {
            destroyed = true;

            const magazine = magazineRef.current;
            const hidden = hiddenViewerRef.current;

            try {
                const $ = window.jQuery;
                if (magazine && $?.fn?.turn) $(magazine).turn("destroy");
            } catch {
                // ignore
            }

            try {
                if (window.NutrientViewer && hidden) window.NutrientViewer.unload(hidden);
            } catch {
                // ignore
            }

            try {
                const onKey = (init as any)._onKey as ((e: KeyboardEvent) => void) | undefined;
                if (onKey) window.removeEventListener("keydown", onKey);
            } catch {
                // ignore
            }

            initializedRef.current = false;
            instanceRef.current = null;
        };
    }, [pdfUrl]);

    return (
        <main
            style={{
                minHeight: "100vh",
                display: "grid",
                placeItems: "center",
                padding: 24,
                background: "#0b0b0c",
            }}
        >
            <div
                ref={wrapperRef}
                style={{
                    width: "min(1100px, 100%)",
                    height: "min(82vh, 860px)",
                    borderRadius: 16,
                    background: "#111113",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.45)",
                    overflow: "hidden",
                    display: "grid",
                    gridTemplateRows: "auto 1fr",
                }}
            >
                {/* Controls */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 12,
                        padding: 12,
                        borderBottom: "1px solid rgba(255,255,255,0.06)",
                        color: "rgba(255,255,255,0.85)",
                        fontFamily: "system-ui",
                        fontSize: 14,
                    }}
                >
                    <button
                        onClick={() => window.jQuery?.("#magazine")?.turn?.("previous")}
                        style={{
                            padding: "8px 12px",
                            borderRadius: 10,
                            border: "1px solid rgba(255,255,255,0.12)",
                            background: "rgba(255,255,255,0.06)",
                            color: "rgba(255,255,255,0.9)",
                            cursor: "pointer",
                        }}
                    >
                        Prev
                    </button>

                    <div style={{ opacity: 0.9 }}>
                        Page {pageState.current} / {pageState.total}
                    </div>

                    <button
                        onClick={() => window.jQuery?.("#magazine")?.turn?.("next")}
                        style={{
                            padding: "8px 12px",
                            borderRadius: 10,
                            border: "1px solid rgba(255,255,255,0.12)",
                            background: "rgba(255,255,255,0.06)",
                            color: "rgba(255,255,255,0.9)",
                            cursor: "pointer",
                        }}
                    >
                        Next
                    </button>
                </div>

                {/* Centered flipbook surface */}
                <div style={{ display: "grid", placeItems: "center", padding: 24 }}>
                    <div id="magazine" ref={magazineRef} />
                </div>

                {/* Hidden Nutrient container (we’re headless-rendering pages to canvas) */}
                <div
                    ref={hiddenViewerRef}
                    style={{
                        position: "absolute",
                        left: -9999,
                        top: 0,
                        width: 1,
                        height: 1,
                        overflow: "hidden",
                    }}
                />
            </div>

            {/* Small global tweaks so the pages look like “paper” */}
            <style jsx global>{`
        .turn-page-wrapper canvas {
          background: white;
          box-shadow: 4px 4px 10px rgba(0, 0, 0, 0.18);
        }
        /* turn.js sometimes creates helper pages with transparent background */
        .p-temporal {
          background: white;
        }
      `}</style>
        </main>
    );
}