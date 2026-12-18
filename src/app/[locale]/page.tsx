import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import About from "@/components/sections/About";
import Learning from "@/components/sections/Learning";
import { getLocale, getTranslations } from "next-intl/server";
import type { ProjectSectionCopy } from "@/components/sections/projects/types";
import type { DevelopmentCopy } from "@/components/sections/development/types";

function getRawMessage(message: unknown): string {
  if (typeof message !== "string") {
    throw new Error("Expected a string translation message.");
  }

  return message;
}

export default async function Home() {
  const [locale, t, tAbout, tContact, tSkills, tDevelopment, tProjects] =
    await Promise.all([
      getLocale(),
      getTranslations("hero"),
      getTranslations("about"),
      getTranslations("contact"),
      getTranslations("skills"),
      getTranslations("development"),
      getTranslations("projects"),
    ]);
  const developmentCopy: DevelopmentCopy = {
    section: {
      eyebrow: tDevelopment("section.eyebrow"),
      title: tDevelopment("section.title"),
      description: tDevelopment("section.description"),
    },
    education: {
      category: tDevelopment("education.category"),
      status: tDevelopment("education.status"),
      course: tDevelopment("education.course"),
      institution: tDevelopment("education.institution"),
      institutionLabel: tDevelopment("education.institutionLabel"),
      degreeTypeLabel: tDevelopment("education.degreeTypeLabel"),
      degreeType: tDevelopment("education.degreeType"),
      description: tDevelopment("education.description"),
      footerStatus: tDevelopment("education.footerStatus"),
    },
    learning: {
      category: tDevelopment("learning.category"),
      status: tDevelopment("learning.status"),
      title: tDevelopment("learning.title"),
      description: tDevelopment("learning.description"),
      provider: tDevelopment("learning.provider"),
      courses: {
        uiDesign: {
          title: tDevelopment("learning.courses.uiDesign.title"),
          status: tDevelopment("learning.courses.uiDesign.status"),
        },
        tailwindCss: {
          title: tDevelopment("learning.courses.tailwindCss.title"),
          status: tDevelopment("learning.courses.tailwindCss.status"),
        },
        nextjs: {
          title: tDevelopment("learning.courses.nextjs.title"),
          status: tDevelopment("learning.courses.nextjs.status"),
        },
      },
      footerLabel: tDevelopment("learning.footerLabel"),
      footerValue: tDevelopment("learning.footerValue"),
    },
    certifications: {
      category: tDevelopment("certifications.category"),
      count: tDevelopment("certifications.count"),
      title: tDevelopment("certifications.title"),
      description: tDevelopment("certifications.description"),
      completed: tDevelopment("certifications.completed"),
      provider: tDevelopment("certifications.provider"),
      certificates: {
        reactTypeScript: {
          title: tDevelopment(
            "certifications.certificates.reactTypeScript.title",
          ),
        },
        reactComplete: {
          title: tDevelopment(
            "certifications.certificates.reactComplete.title",
          ),
        },
      },
      footerLabel: tDevelopment("certifications.footerLabel"),
    },
    github: {
      locale,
      title: tDevelopment("github.title"),
      context: tDevelopment("github.context"),
      loading: tDevelopment("github.loading"),
      heatmapLabel: tDevelopment("github.heatmapLabel"),
      contributionIntensity: tDevelopment("github.contributionIntensity"),
      dayTooltip: {
        singular: getRawMessage(tDevelopment.raw("github.dayTooltip.singular")),
        plural: getRawMessage(tDevelopment.raw("github.dayTooltip.plural")),
      },
      less: tDevelopment("github.less"),
      more: tDevelopment("github.more"),
      totalContributions: tDevelopment("github.totalContributions"),
      publicRepositories: tDevelopment("github.publicRepositories"),
      noContributions: tDevelopment("github.noContributions"),
      contributionsUnavailable: tDevelopment("github.contributionsUnavailable"),
      repositoriesUnavailable: tDevelopment("github.repositoriesUnavailable"),
    },
  };
  const projectCopy: ProjectSectionCopy = {
    section: {
      eyebrow: tProjects("section.eyebrow"),
      title: tProjects("section.title"),
      count: tProjects("section.count"),
      note: tProjects("section.note"),
      technologies: tProjects("section.technologies"),
    },
    filters: {
      all: tProjects("filters.all"),
      fullstack: tProjects("filters.fullstack"),
      backend: tProjects("filters.backend"),
    },
    actions: {
      repository: tProjects("actions.repository"),
      documentation: tProjects("actions.documentation"),
      details: tProjects("actions.details"),
    },
    doneLabel: tProjects("done"),
    projects: {
      bookshelf: {
        number: tProjects("bookshelf.number"),
        category: tProjects("bookshelf.category"),
        typeLabel: tProjects("bookshelf.type"),
        title: tProjects("bookshelf.title"),
        description: tProjects("bookshelf.description"),
        highlights: [
          tProjects("bookshelf.highlights.createEdit"),
          tProjects("bookshelf.highlights.readingStatus"),
          tProjects("bookshelf.highlights.validation"),
          tProjects("bookshelf.highlights.integration"),
        ],
      },
      ecommerceApi: {
        number: tProjects("ecommerceApi.number"),
        category: tProjects("ecommerceApi.category"),
        typeLabel: tProjects("ecommerceApi.type"),
        title: tProjects("ecommerceApi.title"),
        description: tProjects("ecommerceApi.description"),
        highlights: [
          tProjects("ecommerceApi.highlights.architecture"),
          tProjects("ecommerceApi.highlights.authentication"),
          tProjects("ecommerceApi.highlights.orders"),
          tProjects("ecommerceApi.highlights.consistency"),
        ],
      },
    },
    preview: {
      bookshelf: {
        frameLabel: tProjects("bookshelf.preview.frameLabel"),
        newBook: tProjects("bookshelf.preview.newBook"),
        filters: {
          all: tProjects("bookshelf.preview.filters.all"),
          wantToRead: tProjects("bookshelf.preview.filters.wantToRead"),
          reading: tProjects("bookshelf.preview.filters.reading"),
          read: tProjects("bookshelf.preview.filters.read"),
        },
        books: {
          first: {
            title: tProjects("bookshelf.preview.books.first.title"),
            author: tProjects("bookshelf.preview.books.first.author"),
            status: tProjects("bookshelf.preview.books.first.status"),
          },
          second: {
            title: tProjects("bookshelf.preview.books.second.title"),
            author: tProjects("bookshelf.preview.books.second.author"),
            status: tProjects("bookshelf.preview.books.second.status"),
          },
          third: {
            title: tProjects("bookshelf.preview.books.third.title"),
            author: tProjects("bookshelf.preview.books.third.author"),
            status: tProjects("bookshelf.preview.books.third.status"),
          },
        },
        formTitle: tProjects("bookshelf.preview.formTitle"),
        schemaStatus: tProjects("bookshelf.preview.schemaStatus"),
        fields: {
          title: tProjects("bookshelf.preview.fields.title"),
          author: tProjects("bookshelf.preview.fields.author"),
          status: tProjects("bookshelf.preview.fields.status"),
          rating: tProjects("bookshelf.preview.fields.rating"),
        },
        values: {
          title: tProjects("bookshelf.preview.values.title"),
          author: tProjects("bookshelf.preview.values.author"),
          status: tProjects("bookshelf.preview.values.status"),
          rating: tProjects("bookshelf.preview.values.rating"),
        },
        footer: tProjects("bookshelf.preview.footer"),
        database: tProjects("bookshelf.preview.database"),
      },
      ecommerceApi: {
        routeListLabel: tProjects("ecommerceApi.preview.routeListLabel"),
        created: tProjects("ecommerceApi.preview.created"),
        authToken: tProjects("ecommerceApi.preview.authToken"),
        requestLabel: tProjects("ecommerceApi.preview.requestLabel"),
        responseLabel: tProjects("ecommerceApi.preview.responseLabel"),
        guardLabel: tProjects("ecommerceApi.preview.guardLabel"),
        transactionLabel: tProjects("ecommerceApi.preview.transactionLabel"),
        guardValue: tProjects("ecommerceApi.preview.guardValue"),
        transactionValue: tProjects("ecommerceApi.preview.transactionValue"),
        footer: tProjects("ecommerceApi.preview.footer"),
        runtime: tProjects("ecommerceApi.preview.runtime"),
      },
    },
  };

  return (
    <main>
      <Header />
      <Hero
        role={t("role")}
        description={t("description")}
        downloadCV={t("downloadCV")}
        viewProjects={t("viewProjects")}
      />
      <Projects copy={projectCopy} />
      <Skills
        title={tSkills("title")}
        hint={tSkills("hint")}
        categories={{
          backend: tSkills("categories.backend"),
          frontend: tSkills("categories.frontend"),
          data: tSkills("categories.data"),
          infra: tSkills("categories.infra"),
        }}
      />
      <About
        copy={{
          section: {
            eyebrow: tAbout("section.eyebrow"),
            title: tAbout("section.title"),
          },
          objective: {
            label: tAbout("objective.label"),
            body: tAbout("objective.body"),
          },
          profile: {
            education: tAbout("profile.education"),
            languages: tAbout("profile.languages"),
            focus: tAbout("profile.focus"),
          },
          pillars: {
            modularArchitecture: {
              tag: tAbout("pillars.modularArchitecture.tag"),
              title: tAbout("pillars.modularArchitecture.title"),
              description: tAbout("pillars.modularArchitecture.description"),
            },
            businessRulesAndData: {
              tag: tAbout("pillars.businessRulesAndData.tag"),
              title: tAbout("pillars.businessRulesAndData.title"),
              description: tAbout("pillars.businessRulesAndData.description"),
            },
            codeQuality: {
              tag: tAbout("pillars.codeQuality.tag"),
              title: tAbout("pillars.codeQuality.title"),
              description: tAbout("pillars.codeQuality.description"),
            },
          },
        }}
      />
      <Learning copy={developmentCopy} />
      <Contact
        title={tContact("title")}
        heading={tContact("heading")}
        subheading={tContact("subheading")}
        availability={tContact("availability")}
        copyEmail={tContact("copyEmail")}
        emailCopied={tContact("emailCopied")}
        emailCopyFailed={tContact("emailCopyFailed")}
        sendEmail={tContact("sendEmail")}
        downloadCV={tContact("downloadCV")}
      />
      <Footer />
    </main>
  );
}
