const textClass = "text-gray-700 dark:text-gray-300";

// Turns **bold** and *italic* into elements.
function inline(text) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

function Block({ text }) {
  if (text.startsWith("## ")) {
    return <h2 className="mb-3 mt-8 text-xl font-semibold text-gray-900 dark:text-gray-100">{inline(text.slice(3))}</h2>;
  }
  if (text.startsWith("- ")) {
    return (
      <ul className={`mb-4 list-disc space-y-1 pl-6 ${textClass}`}>
        {text.split("\n").map((line, i) => <li key={i}>{inline(line.replace(/^- /, ""))}</li>)}
      </ul>
    );
  }
  if (/^\d+\. /.test(text)) {
    return (
      <ol className={`mb-4 list-decimal space-y-1 pl-6 ${textClass}`}>
        {text.split("\n").map((line, i) => <li key={i}>{inline(line.replace(/^\d+\. /, ""))}</li>)}
      </ol>
    );
  }
  return <p className={`mb-4 leading-relaxed ${textClass}`}>{inline(text)}</p>;
}

// Supports paragraphs, "## headings", "- lists", "1. lists", **bold** and *italic*.
export default function MarkdownRenderer({ content }) {
  return content
    .split(/\r?\n\s*\r?\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, i) => <Block key={i} text={block} />);
}
