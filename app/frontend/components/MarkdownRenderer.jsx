import BulletList from "./BulletList";
import Heading from "./Heading";
import Text from "./Text";

// Turns **bold** and *italic* into elements.
function inline(text) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

const listItems = (text, marker) => text.split("\n").map((line) => inline(line.replace(marker, "")));

function Block({ text }) {
  if (text.startsWith("## ")) return <Heading className="mt-8 mb-3">{inline(text.slice(3))}</Heading>;
  if (text.startsWith("- ")) return <BulletList items={listItems(text, /^- /)} className="mb-4" />;
  if (/^\d+\. /.test(text)) return <BulletList ordered items={listItems(text, /^\d+\. /)} className="mb-4" />;
  return <Text className="mb-4">{inline(text)}</Text>;
}

// Supports paragraphs, "## headings", "- lists", "1. lists", **bold** and *italic*.
export default function MarkdownRenderer({ content }) {
  return content
    .split(/\r?\n\s*\r?\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, i) => <Block key={i} text={block} />);
}
