import { Maximize2 } from "lucide-react";
import { lazy, Suspense, useState } from "react";
import { categories, figures } from "../data";
import "../styles/thesis.css";
const FigureViewer = lazy(() => import("./FigureViewer"));

export const ResearchGallery = () => {
  const [category, choose] = useState<(typeof categories)[number]>("All");
  const [expanded, expand] = useState(false);
  const [index, show] = useState<number | null>(null);
  const items =
    category === "All"
      ? [...figures].sort((a, b) => a.slide - b.slide)
      : figures.filter((f) => f.group === category);
  return (
    <>
      <h3 className="tf-caption">Research gallery</h3>
      <div className="tf-tabs" role="group" aria-label="Filter thesis figures">
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={category === c}
            onClick={() => {
              choose(c);
              expand(false);
            }}
          >
            {c}{" "}
            <span>
              {c === "All"
                ? figures.length
                : figures.filter((f) => f.group === c).length}
            </span>
          </button>
        ))}
      </div>
      <div className="tf-grid" data-view={category}>
        {items.slice(0, expanded ? items.length : 6).map((f, i) => (
          <button
            className="tf-card"
            key={f.id}
            onClick={() => show(i)}
            aria-label={"Enlarge " + f.title + ", slide " + f.slide}
          >
            <span className="tf-frame" data-group={f.group}>
              <img
                decoding="async"
                loading="lazy"
                src={f.preview}
                alt={f.description}
              />
            </span>
            <span className="tf-label">
              Slide {String(f.slide).padStart(2, "0")}{" "}
              <Maximize2 size={16} aria-hidden />
            </span>
            <strong>{f.title}</strong>
          </button>
        ))}
      </div>
      {items.length > 6 && (
        <button
          className="btn mt-6"
          aria-expanded={expanded}
          onClick={() => expand(!expanded)}
        >
          {expanded ? "Show less" : "Show all " + items.length + " images"}
        </button>
      )}
      {index !== null && (
        <Suspense fallback={<div role="status">Opening figure…</div>}>
          <FigureViewer items={items} index={index} show={show} />
        </Suspense>
      )}
    </>
  );
};
