// Turns **bold** and *italic* into elements.
function inline(text) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

const lines = (text, marker) => text.split("\n").map((line) => inline(line.replace(marker, "")));

function Block({ text }) {
  if (text.startsWith("## ")) return <h2 className="mt-12 font-display text-[28px] leading-[34px] font-[650] [font-stretch:92%] text-balance">{inline(text.slice(3))}</h2>;
  if (text.startsWith("### ")) return <h3 className="mt-8 font-display text-[21px] leading-7 font-semibold text-balance">{inline(text.slice(4))}</h3>;
  if (text.startsWith("> ")) {
    return (
      <blockquote className="border-l-[3px] border-ink pl-5 font-display text-[22px] leading-[30px] font-medium [font-stretch:92%] sm:text-[26px] sm:leading-[34px]">
        {lines(text, /^>\s?/).map((line, i) => <span key={i} className="block">{line}</span>)}
      </blockquote>
    );
  }
  if (text.startsWith("- ")) return <ul className="list-disc pl-5 [&>li+li]:mt-2">{lines(text, /^- /).map((item, i) => <li key={i}>{item}</li>)}</ul>;
  if (/^\d+\. /.test(text)) return <ol className="list-decimal pl-[1.4em] [&>li+li]:mt-2">{lines(text, /^\d+\. /).map((item, i) => <li key={i}>{item}</li>)}</ol>;
  return <p>{inline(text)}</p>;
}

// Long writing, such as a thought. Supports paragraphs, "## headings", "### smaller headings",
// "> quotes", "- lists", "1. lists", **bold** and *italic*.
export default function MarkdownRenderer({ content }) {
  return (
    <div className="text-[18px] leading-[30px] break-words text-pretty [&>*+*]:mt-5">
      {content
        .split(/\r?\n\s*\r?\n/)
        .map((block) => block.trim())
        .filter(Boolean)
        .map((block, i) => <Block key={i} text={block} />)}
    </div>
  );
}
