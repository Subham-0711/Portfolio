import { PropsWithChildren, useEffect, useState } from "react";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import Achievements from "./Achievements";
import SoftSkills from "./SoftSkills";
import TechStack from "./TechStack";
import WebGLErrorBoundary from "./WebGLErrorBoundary";
import setSplitText from "./utils/splitText";

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );

  useEffect(() => {
    const resizeHandler = () => {
      setSplitText();
      setIsDesktopView(window.innerWidth > 1024);
    };
    resizeHandler();
    window.addEventListener("resize", resizeHandler);

    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "60px 0px", threshold: 0.04 }
    );

    revealEls.forEach((el) => observer.observe(el));

    // Reveal elements already above/near viewport or if observer lags
    const safetyTimer = setTimeout(() => {
      revealEls.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 1.15) {
          el.classList.add("is-revealed");
          observer.unobserve(el);
        }
      });
    }, 800);

    return () => {
      window.removeEventListener("resize", resizeHandler);
      observer.disconnect();
      clearTimeout(safetyTimer);
    };
  }, []);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <SocialIcons />
      {isDesktopView && children}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing>{!isDesktopView && children}</Landing>
            <About />
            <WhatIDo />
            <Career />
            <Work />
            <Achievements />
            <WebGLErrorBoundary>
              <TechStack isDesktopView={isDesktopView} />
            </WebGLErrorBoundary>
            <SoftSkills />
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
