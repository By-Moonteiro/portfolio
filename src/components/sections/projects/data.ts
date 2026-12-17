import type { ProjectDefinition } from "./types";

export const projectData = [
  {
    copyKey: "ecommerceApi",
    type: "backend",
    slug: "ecommerce",
    status: "DONE",
    year: 2026,
    preview: {
      kind: "api",
      routes: [
        { method: "POST", path: "/auth/login" },
        { method: "GET", path: "/products" },
        { method: "POST", path: "/orders" },
      ],
    },
    stack: [
      "NestJS",
      "TypeScript",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "Zod",
      "Swagger",
      "Scalar",
      "Vitest",
      "Docker",
    ],
    repo: "https://github.com/By-Moonteiro/e-commerce-api",
    documentationUrl: "https://e-commerce-backend-782l.onrender.com/docs",
  },
  {
    copyKey: "bookshelf",
    type: "fullstack",
    slug: "bookshelf",
    status: "DONE",
    year: 2026,
    preview: { kind: "bookshelf" },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Hook Form",
      "Zod",
      "NestJS",
      "Fastify",
      "Prisma",
      "PostgreSQL",
    ],
    repo: "https://github.com/By-Moonteiro/bookshelf-project",
  },
] as const satisfies readonly ProjectDefinition[];
