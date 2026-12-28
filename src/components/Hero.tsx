import { useEffect, useRef } from "react";
import { MapPin, FileText, Scan, FlaskConical } from "lucide-react";
import photo from "../assets/portrait.webp";
import { cv, interests } from "../data";
import type { Actions } from "../types";
export const Hero = ({ open }: Actions) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (
      !matchMedia("(prefers-reduced-motion:no-preference) and (pointer:fine)")
        .matches ||
      navigator.hardwareConcurrency <= 4
    )
      return;
    let dispose = () => {},
      alive = true;
    import("gsap").then(({ gsap }) => {
      if (!alive) return;
      const ctx = gsap.context(() => {
        const move = gsap.quickTo(".molecule", "x", {
          duration: 1,
          ease: "power3",
        });
        const track = (e: PointerEvent) =>
          move((e.clientX / innerWidth - 0.5) * 36);
        el.addEventListener("pointermove", track);
        gsap.from(".actions", {
          y: 14,
          opacity: 0,
          clearProps: "transform,opacity",
          duration: 0.45,
        });
        return () => el.removeEventListener("pointermove", track);
      }, el);
      dispose = () => ctx.revert();
    });
    return () => {
      alive = false;
      dispose();
    };
  }, []);
  return (
    <div id="Home" ref={ref}>
      <div className="wrap hero">
        <div className="relative">
          <div className="label">Biochemistry & Biotechnology</div>
          <h1>
            Md. Mahfozor
            <br />
            <i>Rahman</i>
          </h1>
          <p>
            I’m an honorary research assistant at{" "}
            <strong>North South University</strong> exploring plant bioactives,
            nanobiotechnology and sustainable vector control.
          </p>
          <div className="flex items-center gap-2 location">
            <MapPin />
            Dhaka, Bangladesh
          </div>
          <div className="actions flex flex-wrap gap-3">
            <a className="btn primary" href="#Research">
              <FlaskConical />
              Explore research
            </a>
            <button className="btn" onClick={() => open(cv)}>
              <FileText />
              View CV
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="molecule" />
          <button
            className="portrait"
            aria-label="Enlarge poster presentation photo"
            onClick={() =>
              open({ title: "Poster presentation", url: photo, photo: true })
            }
          >
            <img
              fetchPriority="high"
              src={photo}
              width="1200"
              height="1600"
              alt="Mahfozor beside his research poster at North South University"
            />
            <span className="circle">
              <Scan />
            </span>
          </button>
        </div>
      </div>
      <div className="wrap interests">
        {interests.map(([Icon, name]) => (
          <div key={name}>
            <Icon />
            {name}
          </div>
        ))}
      </div>
    </div>
  );
};
