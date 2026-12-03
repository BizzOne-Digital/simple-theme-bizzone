import Link from "next/link";
import { Fragment } from "react";

/** Renders **bold** segments; the rest is plain text. */
function Bold({ text }: { text: string }) {
  return <>{text.split(/(\*\*[^*]+\*\*)/g).map((t, i) => (/^\*\*[^*]+\*\*$/.test(t) ? <strong key={i} className="font-bold text-white">{t.slice(2, -2)}</strong> : <Fragment key={i}>{t}</Fragment>))}</>;
}

/** Renders text with inline [anchor text](/path) links as Next.js links, and **bold** text. */
export default function InlineText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(<Bold key={i++} text={text.slice(last, m.index)} />);
    const [, label, href] = m;
    const external = /^https?:\/\//.test(href);
    parts.push(
      external ? (
        <a key={i++} href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-mint underline-offset-4 hover:underline">{label}</a>
      ) : (
        <Link key={i++} href={href} className="font-semibold text-brand-mint underline-offset-4 hover:underline">{label}</Link>
      )
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(<Bold key={i++} text={text.slice(last)} />);
  return <>{parts}</>;
}
