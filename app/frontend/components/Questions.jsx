import { useId, useState } from "react";
import Icon from "./Icon";

// Common questions, between lines. Each answer opens under its question.
// `items` are { question, answer }, where an answer can be any element. `level` is the questions' heading level.
export default function Questions({ items, level = 3, className = "" }) {
  const id = useId();
  const [open, setOpen] = useState([]);
  const toggle = (question) => setOpen(open.includes(question) ? open.filter((other) => other !== question) : [...open, question]);
  const Heading = `h${level}`;

  return (
    <ul className={`break-words ${className}`}>
      {items.map(({ question, answer }, i) => {
        const expanded = open.includes(question);
        return (
          <li key={question} className="border-t border-line last:border-b">
            <Heading className="type-body">
              <button
                type="button" aria-expanded={expanded} aria-controls={`${id}-${i}`} onClick={() => toggle(question)}
                className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 rounded-xs py-4 text-left font-semibold text-fg"
              >
                <span className="min-w-0 flex-1">{question}</span>
                <Icon name="chevron-down" className={`text-fg-2 transition-transform motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`} />
              </button>
            </Heading>
            <div id={`${id}-${i}`} hidden={!expanded} className="max-w-[40em] pb-5 text-fg-2">{answer}</div>
          </li>
        );
      })}
    </ul>
  );
}
