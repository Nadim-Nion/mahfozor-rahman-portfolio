import { useEffect, useState } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import { sections } from "../data";
export const Header = () => {
  const [light, set] = useState(
    document.documentElement.dataset.theme === "light",
  );
  const [menu, toggle] = useState(false);
  const [active, select] = useState("Home");
  useEffect(() => {
    const nodes = sections.map((id) => document.getElementById(id)!);
    const update = () =>
      select(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 2
          ? "Contact"
          : nodes
              .filter(
                (n) => n.getBoundingClientRect().top <= innerHeight * 0.35,
              )
              .pop()?.id || "Home",
      );
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <div className="wrap flex items-center justify-between">
        <a
          href="#Home"
          onClick={() => toggle(false)}
          className="brand flex items-center gap-2"
        >
          <img width="40" height="40" alt="" src="/logo.svg" />
          Mahfozor Rahman
        </a>
        <nav className={menu ? "shown" : ""}>
          {sections.map((id) => (
            <a
              key={id}
              aria-current={active === id ? "location" : undefined}
              href={"#" + id}
              onClick={() => toggle(false)}
            >
              {id}
            </a>
          ))}
        </nav>
        <div className="flex gap-2">
          <button
            className="circle"
            aria-label={"Switch to " + (light ? "dark" : "light") + " mode"}
            onClick={() => {
              const theme = light ? "dark" : "light";
              document.documentElement.dataset.theme = theme;
              set(!light);
              try {
                localStorage.theme = theme;
              } catch {}
            }}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <button
            className="circle menu"
            aria-expanded={menu}
            aria-label="Navigation"
            onClick={() => toggle(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
};
