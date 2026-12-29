import { lazy, Suspense, useState } from "react";
import type { Resource } from "./types";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Research } from "./components/Research";
import { Experience } from "./components/Experience";
import { Education } from "./components/Education";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { PosterPresentation } from "./components/PosterPresentation";
const Viewer = lazy(() => import("./components/Viewer"));
const App = () => {
  const [doc, open] = useState<Resource>();
  return (
    <>
      <a href="#Home" className="skip">
        Skip navigation
      </a>
      <Header />
      <main>
        <Hero open={open} />
        <div className="wrap">
          <Research open={open} />
          <PosterPresentation open={open} />
          <Experience />
          <Education />
          <Skills />
          <Contact />
        </div>
      </main>
      {doc && (
        <Suspense
          fallback={
            <div role="status" className="fixed bottom-6 left-6">
              Opening…
            </div>
          }
        >
          <Viewer doc={doc} close={() => open(undefined)} />
        </Suspense>
      )}
    </>
  );
};
export default App;
