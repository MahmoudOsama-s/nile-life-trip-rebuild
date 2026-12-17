import Link from "next/link";

// Renders simple markdown: **bold**, *italic*, [text](url), line breaks, "- " bullets
export default function RichText({ text, className = "" }: { text: string | null; className?: string }) {
  if (!text) return null;
  const lines = text.split("\n");
  return (
    <div className={className}>
      {lines.map((line, i) => {
        const bullet = line.trim().startsWith("- ");
        const content = bullet ? line.trim().slice(2) : line;
        const parts = content.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
        const rendered = parts.map((part, j) => {
          if (part.startsWith("**")) return <strong key={j} className="font-bold text-nile">{part.slice(2, -2)}</strong>;
          if (part.startsWith("*")) return <em key={j}>{part.slice(1, -1)}</em>;
          const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
          if (m) return m[2].startsWith("/") ? <Link key={j} href={m[2]} className="font-bold text-gold underline">{m[1]}</Link> : <a key={j} href={m[2]} target="_blank" rel="noopener noreferrer" className="font-bold text-gold underline">{m[1]}</a>;
          return <span key={j}>{part}</span>;
        });
        if (!content.trim()) return <div key={i} className="h-3" />;
        return bullet ? <p key={i} className="ml-5 list-item">• {rendered}</p> : <p key={i}>{rendered}</p>;
      })}
    </div>
  );
}
