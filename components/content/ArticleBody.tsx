import type { ReactNode } from "react";

/** Help-article lines: "## " heading, "- " bullet, "1. " numbered step, otherwise a paragraph. */
export function ArticleBody({ lines }: { lines: readonly string[] }) {
  const out: ReactNode[] = [];
  let ul: string[] = [];
  let ol: string[] = [];
  const flush = (k: number) => {
    if (ul.length) out.push(<ul key={`u${k}`} className="my-3 list-disc space-y-1.5 pl-6">{ul.map((x, i) => <li key={i}>{x}</li>)}</ul>);
    if (ol.length) out.push(<ol key={`o${k}`} className="my-3 list-decimal space-y-1.5 pl-6">{ol.map((x, i) => <li key={i}>{x}</li>)}</ol>);
    ul = [];
    ol = [];
  };
  lines.forEach((l, k) => {
    if (l.startsWith("## ")) {
      flush(k);
      out.push(<h2 key={k} className="mb-1 mt-6 font-display text-lg font-extrabold">{l.slice(3)}</h2>);
    } else if (l.startsWith("- ")) {
      if (ol.length) flush(k);
      ul.push(l.slice(2));
    } else if (/^\d+\.\s/.test(l)) {
      if (ul.length) flush(k);
      ol.push(l.replace(/^\d+\.\s/, ""));
    } else {
      flush(k);
      out.push(<p key={k} className="my-3">{l}</p>);
    }
  });
  flush(lines.length);
  return <div className="text-[15px] leading-relaxed">{out}</div>;
}
