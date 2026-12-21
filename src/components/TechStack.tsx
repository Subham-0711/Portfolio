import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { techList } from "../data/techData";

const TechStackScene = lazy(() => import("./TechStackScene"));

interface TechStackProps {
  isDesktopView: boolean;
}

const TechStack = ({ isDesktopView }: TechStackProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (!isDesktopView) return;
    const el = containerRef.current;
    if (!el) return;

    // Preload the heavy R3F + Rapier WASM bundle only when approaching the section
    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: "800px 0px" }
    );
    loadObserver.observe(el);

    // Pause physics & rendering when section is far off-screen
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsActive(entry.isIntersecting);
        });
      },
      { rootMargin: "200px 0px", threshold: 0.01 }
    );
    activeObserver.observe(el);

    return () => {
      loadObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [isDesktopView]);

  return (
    <div className="techstack" id="techstack" ref={containerRef}>
      <h2>
        MY <span>TECH STACK</span>
      </h2>

      {isDesktopView ? (
        shouldLoad && (
          <Suspense fallback={null}>
            <TechStackScene isActive={isActive} />
          </Suspense>
        )
      ) : (
        <div className="techstack-grid">
          {techList.map((tech) => (
            <div className="techstack-card" key={tech.name}>
              <span
                className="techstack-badge"
                style={{
                  backgroundColor: tech.bgColor,
                  color: tech.textColor,
                  border: "1px solid rgba(255, 255, 255, 0.16)",
                }}
              >
                {tech.shortLabel}
              </span>
              <span className="techstack-name">{tech.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TechStack;
