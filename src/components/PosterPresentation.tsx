import { ResearchGallery } from "./ResearchGallery";
import { Download, FileText, Maximize2, Presentation } from "lucide-react";
import photo from "../assets/portrait.webp";
import poster from "../assets/Poster.pdf"; /* ../assets/poster-presentation.webp */
import type { Actions } from "../types";

export const PosterPresentation = ({ open }: Actions) => (
  <section id="Presentations" aria-labelledby="presentation-title">
    <h2 id="presentation-title" className="mb-8">
      Poster <i>presentation</i>
    </h2>
    <div className="tf-poster">
      <button
        className="tf-photo"
        aria-label="Enlarge Mahfozor’s poster presentation photograph"
        onClick={() =>
          open({ title: "Poster presentation", url: photo, photo: true })
        }
      >
        <img
          loading="lazy"
          decoding="async"
          src={photo}
          width={1200}
          height={1600}
          alt="Md. Mahfozor Rahman standing beside his research poster at North South University"
        />
        <span>
          <Maximize2 size={18} aria-hidden />
        </span>
      </button>
      <div>
        <div className="tf-status">
          <Presentation size={20} aria-hidden />
          Accepted for poster presentation
        </div>
        <h3 className="tf-title">
          Screening of Bangladeshi Plants for Mosquito Larvicidal Activity and{" "}
          <i>LC-MS Profiling</i>
        </h3>
        <p>Md. Mahfozor Rahman · North South University</p>
        <div className="flex flex-wrap gap-3">
          <button
            className="btn primary"
            onClick={() => open({ title: "Research poster", url: poster })}
          >
            <FileText aria-hidden />
            View poster
          </button>
          <a
            className="btn"
            href={poster}
            download="Mahfozor-Rahman-Poster.pdf"
          >
            <Download aria-hidden />
            Download poster
          </a>
        </div>
      </div>
    </div>
    <ResearchGallery />
  </section>
);
