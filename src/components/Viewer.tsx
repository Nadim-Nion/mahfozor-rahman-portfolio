import { lazy, Suspense, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Download, X } from "lucide-react";
import type { Resource } from "../types";
const Pdf = lazy(() => import("./Pdf"));
export default ({ doc, close }: { doc: Resource; close: () => void }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const d = dialog.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      aria-label={doc.title}
      ref={dialog}
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.23 }}
        className="flex flex-col h-full"
      >
        <div className="flex gap-2 items-center p-3">
          <strong className="mr-auto">{doc.title}</strong>
          <a className="circle" aria-label="Download" href={doc.url} download>
            <Download />
          </a>
          <button className="circle" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {doc.photo ? (
          <img
            className="object-contain min-h-0"
            src={doc.url}
            alt="Mahfozor presenting research"
          />
        ) : (
          <Suspense fallback="Loading document…">
            <Pdf url={doc.url} />
          </Suspense>
        )}
      </motion.div>
    </dialog>
  );
};
