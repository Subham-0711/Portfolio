import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              K SUBHAM
              <br />
              <span>KUMAR PATRA</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3 className="landing-label">Developer &amp; AI</h3>
            <h1 className="landing-learner">
              TECH
              <br />
              ENTHUSIAST
            </h1>
            <p className="landing-tagline">
              Full-Stack Builder • AI Enthusiast • D4 Core &amp; AWS SBG LPU
            </p>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
