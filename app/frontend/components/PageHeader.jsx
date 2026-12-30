import Heading from "./Heading";
import Text from "./Text";
import TextLink from "./TextLink";

// The top of every page. `back` is { to, label }, and children go under the title.
export default function PageHeader({ title, subtitle, back, children }) {
  return (
    <header className="mb-8">
      {back && <Text tone="muted" size="small" className="mb-2"><TextLink to={back.to} small>{back.label}</TextLink></Text>}
      <Heading level={1}>{title}</Heading>
      {subtitle && <Text tone="muted" className="mt-2">{subtitle}</Text>}
      {children && <div className="mt-2">{children}</div>}
    </header>
  );
}
