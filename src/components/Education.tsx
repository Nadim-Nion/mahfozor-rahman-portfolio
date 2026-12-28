// export const Education = () => (
//   <section id="Education" className="split">
//     <h2>Education</h2>
//     <div>
//       <small>Started September 2022 · North South University</small>
//       <h3>BSc in Biochemistry and Biotechnology</h3>
//       <p>
//         My coursework includes molecular genetics, plant biochemistry,
//         immunology, bioinformatics and pharmaceutical biotechnology.
//       </p>
//       <br />
//       <small>2019–2021 · Gazipur Cantonment College</small>
//       <h3>Higher Secondary Certificate</h3>
//       <p>Science · GPA 5.00</p>
//     </div>
//   </section>
// );

import { useRef } from "react";
import {
  motion,
  useScroll,
  useReducedMotion,
} from "framer-motion";

import { educationData } from "../data";
import "./Education.css";

export const Education = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 55%"],
  });

  return (
    <section id="Education" className="split">
      <motion.h2
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        Education
      </motion.h2>

      <div ref={timelineRef} className="education-timeline">
        {/* Timeline background */}
        <div className="timeline-track" aria-hidden="true">
          <motion.div
            className="timeline-progress"
            style={{
              scaleY: reduceMotion ? 1 : scrollYProgress,
            }}
          />
        </div>

        {/* Education entries */}
        {educationData.map((item, index) => (
          <motion.article
            key={item.id}
            className="education-item"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: 24 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.65,
              delay: index * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Timeline dot */}
            <motion.div
              className="timeline-dot"
              aria-hidden="true"
              initial={reduceMotion ? false : { scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 16,
                delay: index * 0.12,
              }}
            >
              <span />
            </motion.div>

            {/* Education content */}
            <div className="education-content">
              <small>
                {item.period} · {item.institution}
              </small>

              <h3>{item.degree}</h3>

              <p>{item.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};