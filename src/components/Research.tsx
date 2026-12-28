import { projects } from "../data";
import type { Actions } from "../types";
import { FileText } from "lucide-react";
export const Research = ({ open }: Actions) => (
  <section id="Research">
    <h2>
      Selected <i>research</i>
    </h2>
    {projects.map(({ name, type, description, docs }) => (
      <article key={name} className="split">
        <small>{type}</small>
        <div>
          <h3>{name}</h3>
          <p>{description}</p>
          <div className="flex flex-wrap gap-3">
            {docs.map((doc) => (
              <button className="link" key={doc.url} onClick={() => open(doc)}>
                <FileText />
                {doc.title}
              </button>
            ))}
          </div>
        </div>
      </article>
    ))}
  </section>
);
