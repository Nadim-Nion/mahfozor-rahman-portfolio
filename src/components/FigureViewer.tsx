import { useRef, useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  X,
  ZoomIn,
  ZoomOut,
  Download,
} from "lucide-react";
import type { FigureViewerProps as Props } from "../thesisData";
const FigureViewer = ({ items, index, show }: Props) => {
  const ref = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const f = items[index];
  const step = (n: number) => {
    setZoom(false);
    show((index + n + items.length) % items.length);
  };
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className="tf-dialog"
      aria-labelledby="tf-title"
      onCancel={(event) => {
        event.preventDefault();
        show(null);
      }}
      onKeyDown={(event) => {
        if (!zoom && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
          event.preventDefault();
          step(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="tf-row">
        <span>Slide {f.slide}</span>
        <button
          className="circle"
          aria-label={zoom ? "Fit image" : "Zoom in"}
          onClick={() => setZoom(!zoom)}
        >
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
        <a
          className="circle"
          aria-label="Download original image"
          href={f.src}
          download
        >
          <Download />
        </a>
        <button
          className="circle"
          aria-label="Close viewer"
          onClick={() => show(null)}
        >
          <X />
        </button>
      </div>
      <div key={f.id} className="tf-stage" data-zoom={zoom} tabIndex={0}>
        <img src={f.src} alt={f.description} />
      </div>
      <div aria-live="polite">
        <strong id="tf-title">{f.title}</strong>
        <div>{f.description}</div>
      </div>
      <div className="tf-row">
        <button
          className="circle"
          aria-label="Previous figure"
          onClick={() => step(-1)}
        >
          <ArrowLeft />
        </button>
        <span>
          {index + 1} / {items.length}
        </span>
        <button
          className="circle"
          aria-label="Next figure"
          onClick={() => step(1)}
        >
          <ArrowRight />
        </button>
      </div>
    </dialog>
  );
};
export default FigureViewer;
