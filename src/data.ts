import { Leaf, Atom, Microscope, Earth } from "lucide-react";
import CV from "./assets/CV.pdf";
import poster from "./assets/Poster.pdf";
import first from "./assets/Abstract 1.pdf";
import second from "./assets/Abstract 2.pdf";
import third from "./assets/Abstract 3.pdf";
import book from "./assets/Book chapter.pdf";
export const cv = { title: "Curriculum vitae", url: CV };
export const sections = [
  "Home",
  "Research",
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