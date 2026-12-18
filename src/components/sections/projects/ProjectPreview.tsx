import { BookOpen, Pencil, Plus, Trash2 } from "lucide-react";
import type { ReactNode } from "react";
import type {
  BookshelfPreviewCopy,
  EcommercePreviewCopy,
  Project,
  ProjectSectionCopy,
} from "./types";

interface Props {
  project: Project;
  copy: ProjectSectionCopy["preview"];
}

function PreviewFrame({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div
      aria-hidden="true"
      className="flex h-full min-h-[26rem] min-w-0 flex-col overflow-hidden rounded-sm border"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "rgba(255,255,255,0.02)",
      }}
    >
      {children}
    </div>
  );
}

function BookshelfPreview({ copy }: { copy: BookshelfPreviewCopy }) {
  const filters = [
    copy.filters.all,
    copy.filters.wantToRead,
    copy.filters.reading,
    copy.filters.read,
  ];
  const books = [
    { ...copy.books.first, rating: "5/5 ★" },
    { ...copy.books.second, rating: "4/5 ★" },
    { ...copy.books.third, rating: "—" },
  ];
  const fields = [
    { label: copy.fields.title, value: copy.values.title },
    { label: copy.fields.author, value: copy.values.author },
    { label: copy.fields.status, value: copy.values.status },
    { label: copy.fields.rating, value: copy.values.rating },
  ];

  return (
    <PreviewFrame>
      <div
        className="flex items-center justify-between gap-2 border-b px-3 py-2.5 font-mono text-xs sm:px-4"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "rgba(255,255,255,0.02)",
        }}
      >
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="size-2.5 shrink-0 rounded-full bg-[var(--accent)] opacity-80" />
          <span className="size-2.5 shrink-0 rounded-full bg-[var(--foreground-muted)] opacity-40" />
          <span className="size-2.5 shrink-0 rounded-full bg-[var(--foreground-muted)] opacity-20" />
          <span className="ml-1 flex min-w-0 items-center gap-1.5 font-medium text-[9px] sm:text-xs">
            <BookOpen
              aria-hidden="true"
              className="size-3.5 shrink-0"
              style={{ color: "var(--accent)" }}
            />
            <span className="truncate" style={{ color: "var(--foreground)" }}>
              {copy.frameLabel}
            </span>
          </span>
        </div>
        <span
          className="inline-flex shrink-0 items-center gap-1 border px-2 py-1 text-[10px] font-semibold sm:px-2.5 sm:text-[11px]"
          style={{
            borderColor: "rgba(167,139,250,0.4)",
            color: "var(--accent)",
            backgroundColor: "rgba(167,139,250,0.08)",
          }}
        >
          <Plus aria-hidden="true" className="size-3" />
          {copy.newBook}
        </span>
      </div>

      <div
        className="flex flex-wrap gap-1.5 border-b p-3 font-mono text-[10px] sm:text-[11px]"
        style={{ borderColor: "var(--border)" }}
      >
        {filters.map((filter, index) => (
          <span
            key={filter}
            className="border px-2 py-0.5"
            style={{
              borderColor:
                index === 0 ? "rgba(167,139,250,0.4)" : "var(--border)",
              color:
                index === 0 ? "var(--accent)" : "var(--foreground-muted)",
              backgroundColor:
                index === 0 ? "rgba(167,139,250,0.08)" : "transparent",
            }}
          >
            {filter}
          </span>
        ))}
      </div>

      <div className="flex flex-col gap-2 bg-transparent p-3">
        {books.map((book, index) => (
          <div
            key={book.title}
            className="flex min-w-0 items-center justify-between gap-2 border px-2.5 py-2 font-mono text-[10px] sm:gap-3 sm:px-3 sm:text-xs"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "rgba(255,255,255,0.02)",
            }}
          >
            <div className="flex min-w-0 flex-1 flex-col">
              <span
                className="truncate font-medium"
                style={{ color: "var(--foreground)" }}
              >
                {book.title}
              </span>
              <span
                className="truncate text-[9px] sm:text-[10px]"
                style={{ color: "var(--foreground-muted)" }}
              >
                {book.author}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
              <span
                className="border px-1.5 py-0.5 text-[9px] font-medium sm:px-2 sm:text-[10px]"
                style={{
                  borderColor:
                    index === 2 ? "var(--border)" : "rgba(167,139,250,0.3)",
                  color:
                    index === 2
                      ? "var(--foreground-muted)"
                      : "var(--accent)",
                  backgroundColor:
                    index === 2 ? "transparent" : "rgba(167,139,250,0.08)",
                }}
              >
                {book.status}
              </span>
              <span
                className="font-semibold text-[10px] sm:text-[11px]"
                style={{
                  color:
                    index === 2
                      ? "var(--foreground-muted)"
                      : "var(--accent)",
                }}
              >
                {book.rating}
              </span>
              <span
                className="flex items-center gap-1"
                style={{ color: "var(--foreground-muted)" }}
              >
                <Pencil aria-hidden="true" className="size-3" />
                <Trash2 aria-hidden="true" className="size-3" />
              </span>
            </div>
          </div>
        ))}
      </div>

      <div
        className="mx-3 mb-3 flex flex-col gap-2 border p-3 font-mono"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "rgba(255,255,255,0.02)",
        }}
      >
        <div
          className="flex items-center justify-between gap-2 border-b pb-1.5 text-[9px] sm:text-[11px]"
          style={{
            borderColor: "var(--border)",
            color: "var(--foreground-muted)",
          }}
        >
          <span
            className="flex items-center gap-1.5 font-medium"
            style={{ color: "var(--accent)" }}
          >
            <Pencil aria-hidden="true" className="size-3" />
            {copy.formTitle}
          </span>
          <span className="text-right text-[8px] sm:text-[10px]">
            {copy.schemaStatus}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 font-mono text-[9px] sm:grid-cols-4 sm:text-[10px]">
          {fields.map(({ label, value }) => (
            <div
              key={label}
              className="min-w-0 border p-1.5"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "rgba(0,0,0,0.18)",
              }}
            >
              <span
                className="block"
                style={{ color: "var(--foreground-muted)" }}
              >
                {label}
              </span>
              <span
                className="block truncate font-medium"
                style={{ color: "var(--foreground)" }}
              >
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        className="mt-auto flex items-center justify-between gap-2 border-t px-3 py-2 font-mono text-[9px] sm:px-4 sm:text-[10px]"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "rgba(255,255,255,0.02)",
        }}
      >
        <span style={{ color: "var(--foreground-muted)" }}>{copy.footer}</span>
        <span className="text-right font-medium" style={{ color: "var(--accent)" }}>
          {copy.database}
        </span>
      </div>
    </PreviewFrame>
  );
}

function ApiPreview({
  project,
  copy,
}: {
  project: Project;
  copy: EcommercePreviewCopy;
}) {
  return (
    <PreviewFrame>
      <div
        className="flex items-center justify-between gap-2 border-b px-3 py-2.5 font-mono text-[10px] sm:px-4 sm:text-xs"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "rgba(255,255,255,0.02)",
        }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="shrink-0 border px-2 py-1 font-bold"
            style={{
              borderColor: "rgba(167,139,250,0.3)",
              backgroundColor: "rgba(167,139,250,0.08)",
              color: "var(--accent)",
            }}
          >
            POST
          </span>
          <span
            className="truncate font-medium"
            style={{ color: "var(--foreground)" }}
          >
            /orders
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="font-bold" style={{ color: "var(--accent)" }}>
            {copy.created}
          </span>
          <span
            className="hidden border px-1.5 py-0.5 text-[9px] sm:inline"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "rgba(255,255,255,0.02)",
              color: "var(--foreground-muted)",
            }}
          >
            {copy.authToken}
          </span>
        </div>
      </div>

      <div
        className="flex flex-wrap gap-1.5 border-b px-3 py-2 font-mono text-[9px] sm:px-4 sm:text-[10px]"
        style={{ borderColor: "var(--border)" }}
      >
        {project.preview.kind === "api" &&
          project.preview.routes.map(({ method, path }, index) => (
            <span
              key={`${method}-${path}`}
              className="border px-2 py-0.5"
              style={{
                borderColor:
                  index === 2 ? "rgba(167,139,250,0.4)" : "var(--border)",
                backgroundColor:
                  index === 2 ? "rgba(167,139,250,0.08)" : "transparent",
                color:
                  index === 2 ? "var(--accent)" : "var(--foreground-muted)",
                fontWeight: index === 2 ? 600 : 400,
              }}
            >
              {method} {path}
            </span>
          ))}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-3 font-mono sm:p-4">
        <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-1">
            <span
              className="text-[9px] tracking-wider uppercase sm:text-[10px]"
              style={{ color: "var(--foreground-muted)" }}
            >
              {copy.requestLabel}
            </span>
            <div
              className="h-full border p-3 text-[10px] leading-relaxed sm:text-[11px]"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "rgba(255,255,255,0.02)",
                color: "var(--foreground-muted)",
              }}
            >
              <div>{"{"}</div>
              <div className="pl-3">
                <span style={{ color: "var(--accent)" }}>&quot;items&quot;</span>: [
              </div>
              <div className="pl-6">
                &#123;{" "}
                <span style={{ color: "var(--accent)" }}>
                  &quot;productId&quot;
                </span>
                :{" "}
                <span style={{ color: "var(--foreground)" }}>
                  &quot;prd_04a&quot;
                </span>
                ,{" "}
                <span style={{ color: "var(--accent)" }}>
                  &quot;quantity&quot;
                </span>
                : 2 &#125;
              </div>
              <div className="pl-3">]</div>
              <div>&#125;</div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-1">
            <span
              className="text-[9px] tracking-wider uppercase sm:text-[10px]"
              style={{ color: "var(--foreground-muted)" }}
            >
              {copy.responseLabel}
            </span>
            <div
              className="h-full border p-3 text-[10px] leading-relaxed sm:text-[11px]"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "rgba(255,255,255,0.02)",
                color: "var(--foreground-muted)",
              }}
            >
              <div>{"{"}</div>
              <div className="pl-3">
                <span style={{ color: "var(--accent)" }}>&quot;id&quot;</span>:{" "}
                <span style={{ color: "var(--foreground)" }}>
                  &quot;ord_88f12a&quot;
                </span>
                ,
              </div>
              <div className="pl-3">
                <span style={{ color: "var(--accent)" }}>&quot;status&quot;</span>:{" "}
                <span style={{ color: "var(--foreground)" }}>
                  &quot;PENDING&quot;
                </span>
                ,
              </div>
              <div className="pl-3">
                <span style={{ color: "var(--accent)" }}>&quot;total&quot;</span>:{" "}
                <span style={{ color: "var(--foreground)" }}>189.90</span>
              </div>
              <div>&#125;</div>
            </div>
          </div>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-2 pt-0.5 font-mono text-[9px] sm:text-[11px]">
          <div
            className="flex min-w-0 items-center justify-between gap-1 p-2"
            style={{ backgroundColor: "rgba(255,255,255,0.03)" }}
          >
            <span style={{ color: "var(--foreground-muted)" }}>
              {copy.guardLabel}
            </span>
            <span className="truncate" style={{ color: "var(--accent)" }}>
              {copy.guardValue}
            </span>
          </div>
          <div
            className="flex min-w-0 items-center justify-between gap-1 p-2"
            style={{ backgroundColor: "rgba(255,255,255,0.03)" }}
          >
            <span style={{ color: "var(--foreground-muted)" }}>
              {copy.transactionLabel}
            </span>
            <span className="truncate" style={{ color: "var(--accent)" }}>
              {copy.transactionValue}
            </span>
          </div>
        </div>
      </div>

      <div
        className="mt-auto flex items-center justify-between gap-2 border-t px-3 py-2.5 font-mono text-[9px] sm:px-4 sm:text-[10px]"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "rgba(255,255,255,0.02)",
          color: "var(--foreground-muted)",
        }}
      >
        <span>{copy.footer}</span>
        <span className="text-right font-medium" style={{ color: "var(--accent)" }}>
          {copy.runtime}
        </span>
      </div>
    </PreviewFrame>
  );
}

export default function ProjectPreview({ project, copy }: Props) {
  if (project.preview.kind === "bookshelf") {
    return <BookshelfPreview copy={copy.bookshelf} />;
  }

  return <ApiPreview project={project} copy={copy.ecommerceApi} />;
}
