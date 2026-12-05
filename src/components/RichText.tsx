import React from "react";
import { Link } from "react-router-dom";

const TOKEN = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

/** Renders a copy string with [label](/path) links and **bold**. Internal paths use the router. */
export const RichText: React.FC<{ text: string }> = ({ text }) => {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    if (m[3]) {
      out.push(<strong key={i} className="font-semibold text-ink">{m[3]}</strong>);
    } else {
      const [label, href] = [m[1], m[2]];
      const cls = "font-semibold text-ink underline decoration-haldi decoration-2 underline-offset-4 hover:decoration-leaf";
      out.push(
        href.startsWith("/") ? (
          <Link key={i} to={href} className={cls}>{label}</Link>
        ) : (
          <a key={i} href={href} target="_blank" rel="noopener" className={cls}>{label}</a>
        )
      );
    }
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
};

/** The same string as plain text, for meta tags and structured data. */
export const plainText = (text: string) => text.replace(TOKEN, (_, label, _h, bold) => label ?? bold);
