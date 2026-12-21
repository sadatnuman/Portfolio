"use client";

import { useRef, useState } from "react";

type Props = {
  /** Google Drive file ID of the PDF */
  fileId: string;
  /** Dialog heading, e.g. "CV Preview" */
  title: string;
  className?: string;
  children: React.ReactNode;
};

// Opens a Google Drive PDF inside an accessible <dialog>. The iframe only loads on first open.
export default function PreviewButton({ fileId, title, className, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const viewUrl = `https://drive.google.com/file/d/${fileId}/view?usp=sharing`;
  const downloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;

  const open = () => {
    setOpened(true);
    ref.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const close = () => ref.current?.close();

  return (
    <>
      <button type="button" className={className} onClick={open} aria-haspopup="dialog">
        {children}
      </button>
      <dialog
        ref={ref}
        className="preview"
        aria-label={title}
        onClose={() => (document.documentElement.style.overflow = "")}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
          <h2 className="font-display font-semibold">{title}</h2>
          <div className="flex flex-wrap items-center gap-2">
            <a href={downloadUrl} className="rounded-lg bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground">
              Download
            </a>
            <a
              href={viewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-surface"
            >
              Open in Drive
            </a>
            <button type="button" onClick={close} autoFocus className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-surface">
              Close
            </button>
          </div>
        </div>
        {opened ? (
          <iframe
            className="min-h-0 w-full flex-1 border-0 bg-white"
            src={`https://drive.google.com/file/d/${fileId}/preview`}
            title={title}
          />
        ) : null}
        <p className="px-4 py-2.5 text-xs text-muted-foreground">If the preview does not load, use Download or Open in Drive.</p>
      </dialog>
    </>
  );
}
