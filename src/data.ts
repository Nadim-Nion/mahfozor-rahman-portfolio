import { Leaf, Atom, Microscope, Earth } from "lucide-react";
import CV from "./assets/CV.pdf";
import poster from "./assets/Poster.pdf";
import first from "./assets/Abstract 1.pdf";
import second from "./assets/Abstract 2.pdf";
import third from "./assets/Abstract 3.pdf";
import book from "./assets/Book chapter.pdf";
export const cv = { title: "Curriculum vitae", url: CV };
/* export const sections = [
  "Home",
  "Research",
  "Experience",
  "Education",
  "Skills",
  "Contact",
]; */
export const sections = [
  "Home",
  "Research",
  "Presentations",
  "Experience",
  "Education",
  "Skills",
  "Contact",
];
export const interests = [
  [Leaf, "Phytochemistry"],
  [Atom, "Nanobiotechnology"],
  [Microscope, "Applied Microbiology"],
  [Earth, "Environmental Biotechnology"],
] as const;
export const projects = [
  {
    type: "Undergraduate thesis",
    name: "Bangladeshi plants and mosquito control",
    description:
      "I studied plant extracts from Bangladesh for mosquito larvicidal activity and used LC–MS profiling to explore their chemical composition. I also co-authored a poster on plant extracts and antibacterial activity.",
    docs: [
      { title: "Poster", url: poster },
      { title: "Abstract", url: first },
      { title: "Conference excerpt · P21", url: book },
    ],
  },
  {
    type: "Review in progress",
    name: "Mapping infectious diseases with mass spectrometry",
    description:
      "How do molecular signals vary across infected tissue? This project explores how mass spectrometry imaging can connect those signals with their location.",
    docs: [{ title: "Abstract", url: second }],
  },
  {
    type: "Review in progress",
    name: "Plant metabolites in drug discovery",
    description:
      "This review examines how researchers use metabolite profiles to identify plant compounds worth investigating as drug candidates.",
    docs: [{ title: "Abstract", url: third }],
  },
  {
    type: "Ongoing project",
    name: "Nanobiochar and crop growth",
    description:
      "I’m exploring how applying nanobiochar to crops may affect plant growth and productivity.",
    docs: [],
  },
];
export const skills = [
  "DNA extraction",
  "RNA extraction",
  "PCR",
  "Gel electrophoresis",
  "ELISA",
  "Laboratory equipment handling",
];

export const educationData = [
  {
    id: 1,
    period: "Started September 2022",
    institution: "North South University",
    degree: "BSc in Biochemistry and Biotechnology",
    description:
      "My coursework includes molecular genetics, plant biochemistry, immunology, bioinformatics and pharmaceutical biotechnology.",
  },
  {
    id: 2,
    period: "2019–2021",
    institution: "Gazipur Cantonment College",
    degree: "Higher Secondary Certificate",
    description: "Science · GPA 5.00",
  },
] as const;


/* Thesis data */
export const originals = import.meta.glob<string>("./assets/research/*/*", {
  eager: true,
  query: "?url",
  import: "default",
});

export const previews = import.meta.glob<string>("./assets/research-previews/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
}); 

export const categories = [
  "Results",
  "Field & lab",
  "Background",
  "All",
] as const;

export const records = [
  [
    15,
    15,
    0,
    "Aqueous extracts",
    "Mortality rates by plant species, with standard error bars.",
  ],
  [
    16,
    17,
    0,
    "After pH adjustment",
    "Mortality rates for the selected plants after pH balancing.",
  ],
  [
    23,
    26,
    0,
    "24-hour observations",
    "Grouped bars comparing three concentrations at 24 hours.",
  ],
  [
    24,
    29,
    0,
    "48-hour observations",
    "Grouped bars comparing three concentrations at 48 hours.",
  ],
  [4, 8, 1, "Field collection", "Collecting leaves among trees."],
  [5, 8, 1, "Leaf samples", "Fresh leaves in a collection bag."],
  [6, 8, 1, "Sample weighing", "Leaves on a digital scale."],
  [7, 8, 1, "Plant material", "Green plant material in a lined container."],
  [8, 8, 1, "Aqueous extracts", "Beakers of green liquid arranged on a tray."],
  [9, 8, 1, "Extract sample", "Amber liquid in a glass beaker."],
  [10, 9, 1, "pH measurement", "A benchtop meter and probe in a beaker."],
  [11, 11, 1, "Glassware", "Rows of glass beakers on the laboratory bench."],
  [12, 11, 1, "Laboratory work", "Researcher working at a laboratory bench."],
  [13, 11, 1, "Sample groups", "Foil-covered vessels arranged in rows."],
  [14, 11, 1, "Observation vessels", "Close view of graduated glass beakers."],
  [
    17,
    19,
    1,
    "Material on the balance",
    "A bag of plant material on a digital balance.",
  ],
  [
    18,
    19,
    1,
    "Organic extract samples",
    "Covered samples on a laboratory tray.",
  ],
  [19, 20, 1, "Plant residue", "Dark green material in a container."],
  [20, 20, 1, "Sample vial", "A small labelled vial held for inspection."],
  [
    21,
    22,
    1,
    "Analytical balance",
    "Illustration of an enclosed laboratory balance.",
  ],
  [22, 22, 1, "Observation beaker", "Larvae visible in a graduated beaker."],
  [
    1,
    2,
    2,
    "Dengue in Bangladesh",
    "Annual cases and deaths from 2000 through 15 December 2022.",
  ],
  [
    2,
    3,
    2,
    "Dengue infographic",
    "Mosquito photograph with figures reported in the 2026 presentation.",
  ],
  [
    3,
    4,
    2,
    "Pesticide comparison",
    "A side-by-side comparison of conventional pesticides and biopesticides.",
  ],
] as const;

export const figures = records.map(([id, slide, group, title, description]) => {
  const file = Object.keys(originals).find(
    (path) =>
      path.endsWith("/" + id + ".png") ||
      path.endsWith("/" + id + ".jpg") ||
      path.endsWith("/" + id + ".jpeg"),
  );
  if (!file) throw new Error("Missing thesis visual " + id);
  return {
    id,
    slide,
    group: categories[group],
    title,
    description,
    src: originals[file],
    preview: previews["./assets/research-previews/" + id + ".webp"],
  };
});

export type ThesisFigure = (typeof figures)[number];

export type FigureViewerProps = {
  items: ThesisFigure[];
  index: number;
  show: (i: number | null) => void;
};
