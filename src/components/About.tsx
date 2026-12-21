import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <h2 className="about-headline">
          I DON'T JUST USE TECHNOLOGY. <br />
          <span className="gradient-text">I ARCHITECT &amp; LEAD WITH IT.</span>
        </h2>
        <div className="about-text">
          <p>
            I’m <strong>K. SUBHAM KUMAR PATRA</strong> — a full-stack developer,
            AI &amp; tech enthusiast pursuing engineering at{" "}
            <span className="university-highlight">
              Lovely Professional University (LPU)
            </span>
            .
          </p>
          <p>
            As a <strong>Core Team Member at D4 Community</strong>, a{" "}
            <strong>Member of the AWS Student Builder Group at LPU</strong>,
            and an active product builder, I design scalable web applications,
            explore cloud &amp; generative AI workflows, and collaborate on
            impactful technical initiatives.
          </p>
          <div className="mindset-strip">
            <span className="mindset-label">APPROACH:</span>
            <div className="mindset-flow">
              <span>IDEATE</span> ➔ <span>ARCHITECT</span> ➔ <span>BUILD</span>{" "}
              ➔ <span>LEAD</span>
            </div>
          </div>
          <div className="identity-tags">
            <span className="id-tag">Full-Stack Developer</span>
            <span className="id-tag">AI Enthusiast</span>
            <span className="id-tag">D4 Core Team</span>
            <span className="id-tag">AWS SBG LPU</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
