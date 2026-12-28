import { useEffect, useState, useRef } from "react";
import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentProxy,
  type RenderTask,
} from "pdfjs-dist";
import worker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
GlobalWorkerOptions.workerSrc = worker;
export default ({ url }: { url: string }) => {
  const [pdf, set] = useState<PDFDocumentProxy>(),
    [page, jump] = useState(1),
    [error, fail] = useState(false);
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const task = getDocument(url);
    let alive = true;
    task.promise.then(set).catch(() => alive && fail(true));
    return () => {
      alive = false;
      void task.destroy();
    };
  }, [url]);
  useEffect(() => {
    if (!pdf) return;
    let active = true,
      task: RenderTask | undefined;
    pdf
      .getPage(page)
      .then((p) => {
        if (!active) return;
        const canvas = ref.current!,
          base = p.getViewport({ scale: 1 });
        const viewport = p.getViewport({
          scale: Math.min(1650 / base.width, 2500 / base.height),
        });
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.parentElement!.scrollTop = 0;
        task = p.render({ canvas, viewport });
        return task.promise;
      })
      .catch(() => active && fail(true));
    return () => {
      active = false;
      task?.cancel();
    };
  }, [pdf, page]);
  return (
    <>
      {error ? (
        <a href={url}>Open original PDF</a>
      ) : !pdf ? (
        "Loading…"
      ) : (
        <>
          <div className="overflow-auto grow">
            <canvas className="w-full" ref={ref} aria-label={"Page " + page} />
          </div>
          <div className="flex items-center gap-3 justify-center py-3">
            <button disabled={page === 1} onClick={() => jump(page - 1)}>
              Previous
            </button>
            <input
              key={page}
              className="w-12 border rounded text-center"
              aria-label="Page"
              type="number"
              min="1"
              max={pdf.numPages}
              defaultValue={page}
              onKeyDown={(e) => {
                if (e.key === "Enter") e.currentTarget.blur();
              }}
              onBlur={(e) => {
                if (e.target.value && e.target.validity.valid)
                  jump(+e.target.value);
                else e.target.value = String(page);
              }}
            />{" "}
            / {pdf.numPages}
            <button
              disabled={page === pdf.numPages}
              onClick={() => jump(page + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </>
  );
};
