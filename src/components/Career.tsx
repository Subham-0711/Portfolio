import { ReactNode } from "react";
import "./styles/Career.css";

interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  previousRole?: string;
  description: string;
  icon: ReactNode;
  variant?: "aws" | "d4" | "pentaomnia" | "lpu" | "default";
}

const experienceList: ExperienceItem[] = [
  {
    id: "aws-sbg-lpu",
    role: "Member",
    organization: "AWS Student Builder Group, Lovely Professional University (LPU)",
    period: "PRESENT",
    description:
      "Member of the AWS Student Builder Group at Lovely Professional University, exploring cloud computing, AWS technologies, developer tools, and collaborative learning opportunities while engaging with the developer community.",
    icon: (
      <img
        src="/images/aws-sbg-logo.png"
        alt="AWS Student Builder Group, LPU"
        className="career-org-logo"
        loading="lazy"
        decoding="async"
      />
    ),
    variant: "aws",
  },
  {
    id: "d4-community",
    role: "Core Team Member",
    organization: "D4 Community",
    period: "NOV 2025–PRESENT",
    previousRole: "Previously Co-Lead (Nov – Oct)",
    description:
      "Currently serving as a Core Team Member at D4 Community, contributing to community initiatives, technical activities, collaboration, and student engagement.",
    icon: (
      <img
        src="/images/d4-logo.png"
        alt="D4 Community"
        className="career-org-logo"
        loading="lazy"
        decoding="async"
      />
    ),
    variant: "d4",
  },
  {
    id: "pentaomnia-club",
    role: "Core Volunteer",
    organization: "Pentaomnia Club",
    period: "PRESENT",
    description:
      "Driving event execution, cross-team coordination, and technical outreach with Pentaomnia Club to deliver engaging campus programs.",
    icon: (
      <img
        src="/images/pentaomnia-logo.png"
        alt="Pentaomnia Club"
        className="career-org-logo"
        loading="lazy"
        decoding="async"
      />
    ),
    variant: "pentaomnia",
  },
  {
    id: "lpu-btech",
    role: "B.Tech Engineering",
    organization: "Lovely Professional University",
    period: "CURRENT",
    description:
      "Building deep computer science fundamentals across data structures, algorithms, software architecture, and applied artificial intelligence.",
    icon: (
      <img
        src="/images/lpu-logo.png"
        alt="Lovely Professional University"
        className="career-org-logo career-org-logo-circle"
        loading="lazy"
        decoding="async"
      />
    ),
    variant: "lpu",
  },
];

const Career = () => {
  return (
    <div className="career-section section-container" id="experience">
      <div className="career-container">
        <h2>
          MY JOURNEY <span>&amp;</span>
          <br /> EXPERIENCE
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {experienceList.map((item) => (
            <div
              key={item.id}
              className={`career-info-box career-variant-${item.variant || "default"}`}
            >
              <div className="career-info-in">
                <div className="career-role-header">
                  <span className="career-org-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <div className="career-role">
                    <h4>{item.role}</h4>
                    <h5>{item.organization}</h5>
                    {item.previousRole && (
                      <p className="career-prev-role">{item.previousRole}</p>
                    )}
                  </div>
                </div>
                <span className="career-period-badge">{item.period}</span>
              </div>
              <div className="career-desc-card">
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
