"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Loader2, Minus, Plus, X } from "lucide-react";
import { profile } from "@/lib/data";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Keep this worker in sync with the pdfjs-dist version pinned in package.json.
pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

export default function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [zoom, setZoom] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("Could not load the resume file.");
  const [pdfData, setPdfData] = useState<Uint8Array | null>(null);
  // Keep React-PDF's file prop referentially stable. Recreating { data: pdfData }
  // on every render makes Document reload the same Uint8Array after PDF.js has
  // transferred/detached its ArrayBuffer to the worker, causing postMessage errors.
  const pdfFile = useMemo(() => (pdfData ? { data: pdfData } : null), [pdfData]);
  const [containerWidth, setContainerWidth] = useState(560);
  const fitRef = useRef<HTMLDivElement>(null);

  const handleDocumentLoad = useCallback(({ numPages: pages }: { numPages: number }) => {
    setNumPages(pages);
    setLoading(false);
    setError(false);
  }, []);

  const handleDocumentError = useCallback((reason: Error) => {
    console.error("React-PDF could not render the resume:", reason);
    setLoading(false);
    setErrorMessage(reason.message || "The PDF renderer could not read the resume.");
    setError(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    setZoom(1);
    setNumPages(0);
    setLoading(true);
    setError(false);
    setErrorMessage("Could not load the resume file.");
    setPdfData(null);

    // Fetch through a same-origin endpoint with a non-PDF URL. Passing bytes
    // to pdf.js avoids a direct .pdf request that download managers may hijack.
    const controller = new AbortController();
    fetch("/api/resume-preview", { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Resume request failed (${response.status}).`);
        }
        const bytes = await response.arrayBuffer();
        if (bytes.byteLength < 5) throw new Error("The resume file is empty or incomplete.");
        return new Uint8Array(bytes);
      })
      .then((bytes) => {
        setPdfData(bytes);
      })
      .catch((reason: unknown) => {
        if (reason instanceof DOMException && reason.name === "AbortError") return;
        console.error("Resume preview request failed:", reason);
        setLoading(false);
        setErrorMessage(reason instanceof Error ? reason.message : "Could not fetch the resume file.");
        setError(true);
      });

    return () => controller.abort();
  }, [open]);

  useEffect(() => {
    if (!open || !fitRef.current) return;

    const element = fitRef.current;
    const updateWidth = () => setContainerWidth(Math.max(element.clientWidth - 2, 280));
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);
    return () => observer.disconnect();
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-secondary/60 p-2 backdrop-blur-sm sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
            className="card-glass flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200/70 shadow-cardHover dark:border-slate-700/70 sm:max-h-[88vh]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200/70 bg-white/70 px-4 py-3.5 backdrop-blur-md dark:border-slate-700/60 dark:bg-surface-cardDark/70 sm:px-5">
              <p className="font-display text-sm font-semibold text-secondary dark:text-white">
                Resume Preview
              </p>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setZoom((value) => Math.max(0.3, +(value - 0.15).toFixed(2)))}
                  aria-label="Zoom out"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-ink-soft hover:border-primary/40 hover:text-primary dark:border-slate-600 dark:text-slate-300"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-10 text-center font-mono text-xs text-ink-faint">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  onClick={() => setZoom((value) => Math.min(2, +(value + 0.15).toFixed(2)))}
                  aria-label="Zoom in"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-ink-soft hover:border-primary/40 hover:text-primary dark:border-slate-600 dark:text-slate-300"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={onClose}
                  aria-label="Close preview"
                  className="ml-1 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-ink-soft hover:border-red-300 hover:text-red-500 dark:border-slate-600 dark:text-slate-300 sm:ml-2"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-surface p-3 dark:bg-surface-dark sm:p-6">
              <div ref={fitRef} className="flex min-h-full justify-center">
                <div className="relative w-full">
                  {(loading || error) && (
                    <div className="sticky top-4 z-10 mx-auto flex min-h-24 w-fit items-center justify-center gap-3 rounded-xl bg-white/95 px-5 py-4 text-center text-sm text-ink-faint shadow-card dark:bg-surface-cardDark/95">
                      {error ? (
                        <p>Resume preview failed: {errorMessage}</p>
                      ) : (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin text-primary" />
                          <p>Loading resume preview…</p>
                        </>
                      )}
                    </div>
                  )}

                  {!error && pdfFile && (
                    <Document
                      file={pdfFile}
                      onLoadSuccess={handleDocumentLoad}
                      onLoadError={handleDocumentError}
                      loading={null}
                      error={null}
                      className="flex flex-col items-center gap-5"
                    >
                      {Array.from(new Array(numPages), (_, index) => (
                        <div
                          key={`resume-page-${index + 1}`}
                          className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-card dark:border-slate-700"
                        >
                          <Page
                            pageNumber={index + 1}
                            width={containerWidth}
                            scale={zoom}
                            renderTextLayer
                            renderAnnotationLayer
                            loading={
                              <div className="flex h-[500px] w-full items-center justify-center gap-2 text-sm text-ink-faint">
                                <Loader2 className="h-5 w-5 animate-spin text-primary" />
                                Rendering page…
                              </div>
                            }
                          />
                        </div>
                      ))}
                    </Document>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-slate-200/70 bg-white/70 px-4 py-3.5 backdrop-blur-md dark:border-slate-700/60 dark:bg-surface-cardDark/70 sm:px-5">
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-xs font-medium text-white transition-transform duration-200 hover:scale-[1.03] hover:bg-primary dark:bg-primary"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
