import { skills } from "../data";
export const Skills = () => (
  <section id="Skills" className="split">
    <h2>
      Lab <i>skills</i>
    </h2>
    <ul className="flex flex-wrap gap-3">
      {skills.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  </section>
);
