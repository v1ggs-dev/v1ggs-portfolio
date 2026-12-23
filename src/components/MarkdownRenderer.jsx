import React, { useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSanitize from 'rehype-sanitize';
import { Highlight, themes } from 'prism-react-renderer';
import { Check, Copy, ImageOff } from 'lucide-react';
import { copyToClipboard, slugifyHeading } from '../lib/utils';

/**
 * Resolves custom theme-aware image syntax:
 *   ![alt](theme:https://dark-url|https://light-url)
 * into a standard safe Markdown image URL for the active theme BEFORE parsing,
 * so rehype-sanitize keeps its strict default protocol allowlist intact.
 */
function resolveThemeImages(markdown, theme) {
  if (!markdown) return '';
  return markdown.replace(
    /!\[([^\]]*)\]\(theme:([^|\s)]+)\|([^)\s]+)\)/g,
    (_, alt, darkUrl, lightUrl) => {
      const selected = theme === 'dark' ? darkUrl : lightUrl;
      return `![${alt}](${selected})`;
    }
  );
}

/**
 * Extracts h2/h3 headings outside fenced code blocks for the article TOC.
 */
// eslint-disable-next-line react-refresh/only-export-components
export function extractHeadings(markdown) {
  if (!markdown) return [];
  const headings = [];
  const lines = markdown.split('\n');
  let inFence = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.startsWith('```')) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const text = match[2].replace(/[*_`]/g, '').trim();
      headings.push({
        id: slugifyHeading(text),
        text,
        level,
      });
    }
  }
  return headings;
}

function getNodeText(children) {
  if (typeof children === 'string') return children;
  if (typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.map(getNodeText).join('');
  if (children?.props?.children) return getNodeText(children.props.children);
  return '';
}

function CodeBlock({ language, code, theme }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(code);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const prismTheme = theme === 'dark' ? themes.oneDark : themes.oneLight;

  return (
    <div className="my-7 border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
          {language || 'text'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Code copied to clipboard' : 'Copy code'}
          className="inline-flex items-center gap-1.5 px-2 py-1 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check size={13} className="text-[var(--status-live)]" aria-hidden="true" />
              <span className="text-[var(--status-live)]">Copied</span>
            </>
          ) : (
            <>
              <Copy size={13} aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <Highlight theme={prismTheme} code={code} language={language || 'bash'}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={`${className} p-4 sm:p-5 overflow-x-auto text-[13.5px] leading-[1.65] font-mono !bg-transparent`}
            style={{ ...style, backgroundColor: 'transparent', margin: 0 }}
          >
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  );
}

function ArticleFigure({ src, alt }) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="my-9">
      <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
        {failed ? (
          <div className="py-16 flex flex-col items-center justify-center gap-2 text-[var(--text-muted)]">
            <ImageOff size={22} aria-hidden="true" />
            <span className="text-sm">Image could not be loaded.</span>
          </div>
        ) : (
          <img
            src={src}
            alt={alt || ''}
            loading="lazy"
            onError={() => setFailed(true)}
            className="w-full h-auto block"
          />
        )}
      </div>
      {alt && (
        <figcaption className="mt-2.5 font-mono text-xs text-[var(--text-muted)]">
          {alt}
        </figcaption>
      )}
    </figure>
  );
}

export default function MarkdownRenderer({ content, theme }) {
  const resolved = useMemo(() => resolveThemeImages(content, theme), [content, theme]);

  const components = useMemo(
    () => ({
      h1: ({ children }) => {
        const id = slugifyHeading(getNodeText(children));
        return (
          <h1
            id={id}
            className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[var(--text-primary)] mt-12 mb-5 scroll-mt-24"
          >
            {children}
          </h1>
        );
      },
      h2: ({ children }) => {
        const id = slugifyHeading(getNodeText(children));
        return (
          <h2
            id={id}
            className="font-display font-bold text-2xl sm:text-[1.75rem] tracking-[-0.025em] text-[var(--text-primary)] mt-12 mb-4 pb-2.5 border-b border-[var(--border-subtle)] scroll-mt-24"
          >
            {children}
          </h2>
        );
      },
      h3: ({ children }) => {
        const id = slugifyHeading(getNodeText(children));
        return (
          <h3
            id={id}
            className="font-display font-semibold text-xl tracking-[-0.015em] text-[var(--text-primary)] mt-9 mb-3 scroll-mt-24"
          >
            {children}
          </h3>
        );
      },
      p: ({ children, node }) => {
        // Avoid wrapping standalone figure block inside <p>
        const onlyImg =
          node?.children?.length === 1 && node.children[0].tagName === 'img';
        if (onlyImg) {
          return <>{children}</>;
        }
        return (
          <p className="text-[1.0625rem] leading-[1.72] text-[var(--text-secondary)] mb-5 break-words">
            {children}
          </p>
        );
      },
      a: ({ href, children }) => (
        <a
          href={href}
          target={href?.startsWith('http') ? '_blank' : undefined}
          rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
          className="text-[var(--accent)] underline decoration-[var(--accent)]/40 hover:decoration-[var(--accent)] transition-colors"
        >
          {children}
        </a>
      ),
      strong: ({ children }) => (
        <strong className="font-semibold text-[var(--text-primary)]">{children}</strong>
      ),
      ul: ({ children }) => (
        <ul className="my-5 pl-6 space-y-2 list-disc text-[var(--text-secondary)] marker:text-[var(--accent)]">
          {children}
        </ul>
      ),
      ol: ({ children }) => (
        <ol className="my-5 pl-6 space-y-2 list-decimal text-[var(--text-secondary)] marker:font-mono marker:text-sm marker:text-[var(--accent)]">
          {children}
        </ol>
      ),
      li: ({ children }) => (
        <li className="leading-[1.68] pl-1 break-words">{children}</li>
      ),
      blockquote: ({ children }) => (
        <blockquote className="my-7 px-5 py-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] italic">
          {children}
        </blockquote>
      ),
      hr: () => <hr className="my-12 border-0 h-px bg-[var(--border-subtle)]" />,
      img: ({ src, alt }) => <ArticleFigure src={src} alt={alt} />,
      table: ({ children }) => (
        <div className="my-8 overflow-x-auto border border-[var(--border-subtle)]">
          <table className="w-full text-sm text-left border-collapse">
            {children}
          </table>
        </div>
      ),
      thead: ({ children }) => (
        <thead className="bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
          {children}
        </thead>
      ),
      th: ({ children }) => (
        <th className="px-4 py-3 font-mono text-xs uppercase tracking-[0.06em] font-semibold text-[var(--text-primary)] whitespace-nowrap">
          {children}
        </th>
      ),
      tr: ({ children }) => (
        <tr className="border-b border-[var(--border-subtle)] last:border-0">
          {children}
        </tr>
      ),
      td: ({ children }) => (
        <td className="px-4 py-3 text-[var(--text-secondary)]">{children}</td>
      ),
      pre: ({ children }) => <>{children}</>,
      code: ({ className, children, ...props }) => {
        const match = /language-([\w-]+)/.exec(className || '');
        const codeText = String(children).replace(/\n$/, '');
        const isBlock = Boolean(match) || codeText.includes('\n');

        if (isBlock) {
          return (
            <CodeBlock
              language={match?.[1] || 'text'}
              code={codeText}
              theme={theme}
            />
          );
        }

        return (
          <code
            className="px-1.5 py-0.5 font-mono text-[0.88em] bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] break-words"
            {...props}
          >
            {children}
          </code>
        );
      },
    }),
    [theme]
  );

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeSanitize]}
      components={components}
    >
      {resolved}
    </ReactMarkdown>
  );
}
