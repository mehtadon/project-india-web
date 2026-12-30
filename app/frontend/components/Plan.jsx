import ArrowLink from "./ArrowLink";
import Count from "./Count";
import Heading from "./Heading";
import Text from "./Text";

// Numbered steps in a grid, each under a line. The last one is drawn in ink, as where it all leads.
// `steps` are { title, body, link, action }.
export default function Plan({ steps }) {
  return (
    <ol className="grid grid-cols-1 gap-x-12 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((step, i) => {
        const last = i === steps.length - 1;
        return (
          <li key={step.title} className={`flex flex-col gap-3 pt-5 pb-8 ${last ? "border-t-2 border-ink" : "border-t border-line"}`}>
            <Count size="l" tone={last ? "ink" : "muted"}>{String(i + 1).padStart(2, "0")}</Count>
            <Heading level={3}>{step.title}</Heading>
            <Text tone="soft">{step.body}</Text>
            {step.link && <ArrowLink to={step.link} className="mt-1 self-start">{step.action}</ArrowLink>}
          </li>
        );
      })}
    </ol>
  );
}
