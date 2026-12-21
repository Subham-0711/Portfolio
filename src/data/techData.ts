export interface TechDef {
  name: string;
  shortLabel: string;
  bgColor: string;
  textColor: string;
}

export const webpMap: { [key: string]: string } = {
  React: "/images/react2.webp",
  "Next.js": "/images/next2.webp",
  "Node.js": "/images/node2.webp",
  "REST API": "/images/express.webp",
  MongoDB: "/images/mongo.webp",
  MySQL: "/images/mysql.webp",
  TypeScript: "/images/typescript.webp",
  JavaScript: "/images/javascript.webp",
};

export const techList: TechDef[] = [
  { name: "C", shortLabel: "C", bgColor: "#00599C", textColor: "#FFFFFF" },
  { name: "C++", shortLabel: "C++", bgColor: "#004482", textColor: "#FFFFFF" },
  { name: "Python", shortLabel: "PY", bgColor: "#3776AB", textColor: "#FFD43B" },
  { name: "JavaScript", shortLabel: "JS", bgColor: "#F7DF1E", textColor: "#000000" },
  { name: "TypeScript", shortLabel: "TS", bgColor: "#3178C6", textColor: "#FFFFFF" },
  { name: "HTML5", shortLabel: "H5", bgColor: "#E34F26", textColor: "#FFFFFF" },
  { name: "CSS3", shortLabel: "C3", bgColor: "#1572B6", textColor: "#FFFFFF" },
  { name: "React", shortLabel: "RE", bgColor: "#20232A", textColor: "#61DAFB" },
  { name: "Next.js", shortLabel: "NX", bgColor: "#111827", textColor: "#FFFFFF" },
  { name: "Node.js", shortLabel: "ND", bgColor: "#339933", textColor: "#FFFFFF" },
  { name: "Git", shortLabel: "GIT", bgColor: "#F05032", textColor: "#FFFFFF" },
  { name: "GitHub", shortLabel: "GH", bgColor: "#181717", textColor: "#FFFFFF" },
  { name: "VS Code", shortLabel: "VS", bgColor: "#007ACC", textColor: "#FFFFFF" },
  { name: "REST API", shortLabel: "API", bgColor: "#009688", textColor: "#FFFFFF" },
  { name: "MongoDB", shortLabel: "MG", bgColor: "#13aa52", textColor: "#FFFFFF" },
  { name: "MySQL", shortLabel: "SQL", bgColor: "#4479A1", textColor: "#FFFFFF" },
  { name: "Artificial Intelligence", shortLabel: "AI", bgColor: "#7C3AED", textColor: "#FFFFFF" },
  { name: "Generative AI", shortLabel: "GEN", bgColor: "#EC4899", textColor: "#FFFFFF" },
  { name: "AI Agents", shortLabel: "AG", bgColor: "#2563EB", textColor: "#FFFFFF" },
  { name: "Machine Learning", shortLabel: "ML", bgColor: "#8B5CF6", textColor: "#FFFFFF" },
  { name: "Automation", shortLabel: "AU", bgColor: "#059669", textColor: "#FFFFFF" },
  { name: "Data Structures & Algorithms", shortLabel: "DSA", bgColor: "#0891B2", textColor: "#FFFFFF" },
];
