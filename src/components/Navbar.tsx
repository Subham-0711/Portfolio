import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { MdMenu, MdClose } from "react-icons/md";
import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa6";
import { TbNotes } from "react-icons/tb";
import { getSmoother, setSmoother } from "./utils/scrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);

const navItems = [
  { href: "#about", label: "ABOUT" },
  { href: "#whatido", label: "WHAT I DO" },
  { href: "#experience", label: "EXPERIENCE" },
  { href: "#work", label: "WORK" },
  { href: "#achievements", label: "ACHIEVEMENTS" },
  { href: "#techstack", label: "TECH STACK" },
  { href: "#softskills", label: "SOFT SKILLS" },
  { href: "#contact", label: "CONTACT" },
];

const Navbar = () => {
  const [isPhotoActive, setIsPhotoActive] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const syncScrollSmoother = () => {
      const wrapper = document.getElementById("smooth-wrapper");
      const content = document.getElementById("smooth-content");
      if (!wrapper || !content) return;

      if (window.innerWidth > 1024) {
        const existing = ScrollSmoother.get();
        let activeSmoother: ScrollSmoother;
        if (existing) {
          activeSmoother = existing;
        } else {
          activeSmoother = ScrollSmoother.create({
            wrapper: "#smooth-wrapper",
            content: "#smooth-content",
            smooth: 1.7,
            speed: 1.7,
            effects: true,
            autoResize: true,
            ignoreMobileResize: true,
          });
        }
        setSmoother(activeSmoother);
        activeSmoother.paused(false);
        setIsMenuOpen(false);
      } else {
        const existing = ScrollSmoother.get();
        if (existing) {
          existing.kill();
        }
        setSmoother(undefined);
      }
      ScrollTrigger.refresh();
    };

    syncScrollSmoother();

    const handleResize = () => {
      syncScrollSmoother();
      if (getSmoother()) {
        ScrollSmoother.refresh(true);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    section: string
  ) => {
    e.preventDefault();
    setIsMenuOpen(false);

    const smoother = getSmoother();
    if (window.innerWidth > 1024 && smoother) {
      smoother.scrollTo(section, true, "top top");
    } else {
      const target = document.querySelector(section);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const handlePhotoClick = (e: React.MouseEvent) => {
    if (window.innerWidth <= 1024) {
      e.preventDefault();
      setIsPhotoActive((prev) => !prev);
    }
  };

  return (
    <>
      <header className="header">
        <div
          className={`navbar-brand-wrapper ${isPhotoActive ? "active" : ""}`}
          onClick={handlePhotoClick}
        >
          <a href="/#" className="navbar-brand-link" data-cursor="disable">
            <div className="profile-photo-container">
              <img
                src="/images/profile.jpg"
                alt="K. Subham Kumar Patra"
                className="navbar-profile-img"
                width={38}
                height={38}
                decoding="async"
              />
            </div>
            <span className="navbar-title-text">KSKP</span>
          </a>
        </div>

        <button
          type="button"
          className={`navbar-hamburger ${isMenuOpen ? "is-open" : ""}`}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-drawer"
          data-cursor="disable"
        >
          {isMenuOpen ? <MdClose /> : <MdMenu />}
        </button>

        <ul className="navbar-desktop-links">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                data-href={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                <HoverLinks text={item.label} />
              </a>
            </li>
          ))}
        </ul>
      </header>

      {/* Mobile / Tablet Navigation Drawer */}
      <div
        className={`mobile-nav-backdrop ${isMenuOpen ? "open" : ""}`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden={!isMenuOpen}
      />
      <nav
        id="mobile-nav-drawer"
        className={`mobile-nav-drawer ${isMenuOpen ? "open" : ""}`}
        aria-label="Mobile Navigation"
        aria-hidden={!isMenuOpen}
      >
        <ul className="mobile-nav-list">
          {navItems.map((item, idx) => (
            <li
              key={item.href}
              style={{ transitionDelay: isMenuOpen ? `${idx * 30}ms` : "0ms" }}
            >
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                data-cursor="disable"
              >
                <span className="mobile-nav-num">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="mobile-nav-text">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mobile-nav-footer">
          <a
            href="/K_Subham_Kumar_Patra_CV.pdf"
            target="_blank"
            rel="noreferrer"
            className="mobile-nav-cv-btn"
            onClick={() => setIsMenuOpen(false)}
            data-cursor="disable"
          >
            <TbNotes />
            <span>View CV / Resume</span>
          </a>
          <div className="mobile-nav-socials">
            <a
              href="https://github.com/Subham-0711"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              data-cursor="disable"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/k-subham-07-kumar-patra"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              data-cursor="disable"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://www.instagram.com/its._subham._07/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              data-cursor="disable"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </nav>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
