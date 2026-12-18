import type { IconType } from "react-icons";
import {
  SiNodedotjs,
  SiTypescript,
  SiNestjs,
  SiZod,
  SiPrisma,
  SiPostgresql,
  SiSwagger,
  SiJsonwebtokens,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiShadcnui,
  SiDocker,
  SiRender,
  SiVercel,
  SiGit,
  SiGithubactions,
  SiVitest,
} from "react-icons/si";

export interface Skill {
  name: string;
  icon: IconType;
}

export interface SkillGroup {
  key: "backend" | "frontend" | "data" | "infra";
  skills: Skill[];
}

export const GROUPS: SkillGroup[] = [
  {
    key: "backend",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "NestJS", icon: SiNestjs },
      { name: "Zod", icon: SiZod },
      { name: "Swagger", icon: SiSwagger },
      { name: "JWT", icon: SiJsonwebtokens },
    ],
  },
  {
    key: "frontend",
    skills: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "shadcn/ui", icon: SiShadcnui },
    ],
  },
  {
    key: "data",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Prisma", icon: SiPrisma },
      { name: "Neon", icon: SiPostgresql },
    ],
  },
  {
    key: "infra",
    skills: [
      { name: "Docker", icon: SiDocker },
      { name: "Git", icon: SiGit },
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "Vitest", icon: SiVitest },
      { name: "Render", icon: SiRender },
      { name: "Vercel", icon: SiVercel },
    ],
  },
];
