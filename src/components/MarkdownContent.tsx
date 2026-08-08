/**
 * MarkdownContent — lightweight Markdown → JSX renderer.
 * Supports: headings (##, ###), bold (**), italic (*), lists (-), code blocks, links, paragraphs.
 * No external deps; pure TSX.
 *
 * 文件路径: src/components/MarkdownContent.tsx
 */

import type { ReactNode } from "react";

function renderInline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  // Bold **text**
  const boldRe = /\*\*(.+?)\*\*/g;
  // Italic *text*
  const italicRe = /\*(.+?)\*/g;
  // Inline code `code`
  const codeRe = /`(.+?)`/g;
  // Link [text](url)
  const linkRe = /\[(.+?)\]\((.+?)\)/g;

  let remaining = text;
  let key = 0;

  // Process: bold > italic > code > link
  const process = (t: string): ReactNode => {
    const nodes: ReactNode[] = [];
    let i = 0;
    const regex = /(\*\*(.+?)\*\*|\*(.+?)\*|`(.+?)`|\[(.+?)\]\((.+?)\))/g;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(t)) !== null) {
      if (match.index > i) nodes.push(t.slice(i, match.index));
      if (match[2]) nodes.push(<strong key={key++} className="font-semibold">{match[2]}</strong>);
      else if (match[3]) nodes.push(<em key={key++} className="italic">{match[3]}</em>);
      else if (match[4]) nodes.push(<code key={key++} className="rounded bg-gray-100 dark:bg-gray-700 px-1 py-0.5 text-[0.9em] font-mono">{match[4]}</code>);
      else if (match[5]) nodes.push(<a key={key++} href={match[6]} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">{match[5]}</a>);
      i = match.index + match[0].length;
    }
    if (i < t.length) nodes.push(t.slice(i));
    return nodes.length === 1 ? nodes[0] : nodes.length > 0 ? <>{nodes}</> : t;
  };

  return [process(text)];
}

function renderBlock(content: string): ReactNode[] {
  const lines = content.split("\n");
  const nodes: ReactNode[] = [];
  let i = 0;
  let key = 0;
  let inCodeBlock = false;
  let codeLines: string[] = [];
  let codeLang = "";

  while (i < lines.length) {
    const line = lines[i];

    // Code blocks
    if (line.startsWith("```")) {
      if (!inCodeBlock) {
        inCodeBlock = true;
        codeLang = line.slice(3).trim();
        codeLines = [];
      } else {
        inCodeBlock = false;
        nodes.push(
          <pre key={key++} className="overflow-x-auto rounded-lg bg-gray-100 dark:bg-gray-800 p-4 my-3 text-[13px] leading-relaxed font-mono text-gray-800 dark:text-gray-200">
            {codeLang && <div className="text-[10px] text-gray-400 mb-1 uppercase">{codeLang}</div>}
            {codeLines.join("\n")}
          </pre>
        );
        codeLines = [];
      }
      i++;
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      i++;
      continue;
    }

    // Empty line → paragraph break
    if (line.trim() === "") {
      i++;
      continue;
    }

    // Heading ### with anchor
    if (line.startsWith("### ")) {
      const text = line.slice(4);
      const id = "heading-" + text.replace(/\s+/g, "-").replace(/[^\w一-鿿-]/g, "").toLowerCase();
      nodes.push(<h3 key={key++} id={id} className="text-[1.125rem] font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3 scroll-mt-20">{renderInline(text)}</h3>);
      i++; continue;
    }
    // Heading ## with anchor
    if (line.startsWith("## ")) {
      const text = line.slice(3);
      const id = "heading-" + text.replace(/\s+/g, "-").replace(/[^\w一-鿿-]/g, "").toLowerCase();
      nodes.push(<h2 key={key++} id={id} className="text-[1.25rem] font-bold text-gray-900 dark:text-gray-100 mt-8 mb-4 scroll-mt-20">{renderInline(text)}</h2>);
      i++; continue;
    }

    // Unordered list
    if (line.startsWith("- ") || line.startsWith("* ")) {
      const listItems: string[] = [];
      while (i < lines.length && (lines[i].startsWith("- ") || lines[i].startsWith("* "))) {
        listItems.push(lines[i].slice(2));
        i++;
      }
      nodes.push(
        <ul key={key++} className="list-disc pl-5 my-3 space-y-1.5 text-[14px] leading-relaxed text-gray-700 dark:text-gray-300">
          {listItems.map((item, idx) => <li key={idx}>{renderInline(item)}</li>)}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s/.test(line)) {
      const listItems: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        listItems.push(lines[i].replace(/^\d+\.\s/, ""));
        i++;
      }
      nodes.push(
        <ol key={key++} className="list-decimal pl-5 my-3 space-y-1.5 text-[14px] leading-relaxed text-gray-700 dark:text-gray-300">
          {listItems.map((item, idx) => <li key={idx}>{renderInline(item)}</li>)}
        </ol>
      );
      continue;
    }

    // Table (simple: | col1 | col2 |)
    if (line.startsWith("|") && line.endsWith("|")) {
      const tableRows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|") && lines[i].endsWith("|")) {
        const cells = lines[i].split("|").filter(Boolean).map((c) => c.trim());
        // Skip separator rows like |---|---|
        if (!cells.every((c) => /^-+$/.test(c))) {
          tableRows.push(cells);
        }
        i++;
      }
      if (tableRows.length > 0) {
        const [header, ...body] = tableRows;
        nodes.push(
          <div key={key++} className="overflow-x-auto my-3">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  {header.map((h, hi) => <th key={hi} className="px-3 py-2 text-[12px] font-semibold text-gray-600 dark:text-gray-400">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {body.map((row, ri) => (
                  <tr key={ri} className="border-b border-gray-100 dark:border-gray-800">
                    {row.map((cell, ci) => <td key={ci} className="px-3 py-2 text-[13px] text-gray-700 dark:text-gray-300">{renderInline(cell)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      continue;
    }

    // Regular paragraph
    const paraLines: string[] = [];
    while (i < lines.length && lines[i].trim() !== "" && !lines[i].startsWith("#") && !lines[i].startsWith("- ") && !lines[i].startsWith("|") && !lines[i].startsWith("```") && !/^\d+\.\s/.test(lines[i])) {
      paraLines.push(lines[i]);
      i++;
    }
    nodes.push(
      <p key={key++} className="my-2 text-[14px] leading-relaxed text-gray-700 dark:text-gray-300">
        {paraLines.map((pl, pi) => <span key={pi}>{pi > 0 && <br />}{renderInline(pl)}</span>)}
      </p>
    );
  }

  return nodes;
}

type Props = { content: string };

export default function MarkdownContent({ content }: Props) {
  return <div className="markdown-body">{renderBlock(content)}</div>;
}
