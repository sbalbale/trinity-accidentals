import { PortableTextComponents } from "@portabletext/react";

export const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mb-4">{children}</p>,
    h1: ({ children }) => (
      <h2 className="mb-4 mt-10 text-3xl leading-tight text-fg">{children}</h2>
    ),
    h2: ({ children }) => (
      <h2 className="mb-4 mt-10 text-3xl leading-tight text-fg">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-3 mt-8 text-2xl leading-snug text-fg">{children}</h3>
    ),
    h4: ({ children }) => (
      <h4 className="mb-2 mt-6 text-xl leading-snug text-fg">{children}</h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-2 border-glyph pl-5 font-serif text-xl leading-8 text-fg">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-4 list-disc space-y-2 pl-5 marker:text-fg-3">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="mb-4 list-decimal space-y-2 pl-5 marker:font-mono marker:text-fg-3">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-medium text-fg">{children}</strong>
    ),
    em: ({ children }) => <em>{children}</em>,
    underline: ({ children }) => <u className="underline">{children}</u>,
    code: ({ children }) => (
      <code className="rounded bg-raised px-1.5 py-0.5 font-mono text-sm">
        {children}
      </code>
    ),
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-fg underline decoration-glyph/60 underline-offset-4 transition-colors duration-150 hover:text-link"
      >
        {children}
      </a>
    ),
  },
};
