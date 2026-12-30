# Design guide

Every page is built from the shared components in `app/frontend/components/`, so that the whole site looks and works the same. This guide is for people and AI agents alike.

## Rules

1. **Look here first.** If a component does the job, use it.
2. **Pages only arrange things.** In `pages/`, `className` may set spacing and layout (`mt-8`, `grid`, `flex`), never colour, text size, weight, borders or rounded corners.
3. **Change the look in one place.** To restyle something, edit its component, not the page.
4. **Need something new?** Add an option to an existing component if it fits. Otherwise make a small new one, use it everywhere it applies, and add it to this guide.
5. **Keep it simple.** One main button per view, short text, and nothing decorative.

`npm run lint` fails when a page breaks rule 2 or uses a plain `<p>`, `<h2>`, `<button>` or similar.

## Which component to use

### Page

| For | Use |
|---|---|
| Page width and outer spacing | `PageContainer`, with `wide` for columns |
| Title, subtitle and link back | `PageHeader` with `title`, `subtitle`, `back={{ to, label }}` |
| A titled part of a page | `Section` with `title`, `intro`, `divided` for a line above |
| The tabs of an area | `PlaceTabs` |

`Layout` adds the header, footer and messages to every page by itself.

### Text

| For | Use |
|---|---|
| Any running text | `Text` |
| Text that people typed | `Text written`, which keeps their line breaks |
| A heading outside `PageHeader`, `Section` or `Card` | `Heading` with `level` |
| A link inside text | `TextLink` with `to` for our pages, `href` for other sites |
| Bullets or numbers | `BulletList` with `items`, `ordered` |
| Labels with values | `Facts` with `items` |
| A table | `Table` with `headings`, `rows` |
| Blog posts | `MarkdownRenderer` |

`Text` has three tones: `strong` for what matters most, `body` (the default) and `muted` for details. It has three sizes: `small`, `normal` (the default) and `large`, which is only for the home page.

### Boxes and lists

| For | Use |
|---|---|
| An item in a list | `Card`. With `to` and `title`, the whole card is a link |
| A titled list of cards with an empty message | `CardSection` |
| Something the reader should know | `Notice` |
| Asking the reader to do something | `CalloutSection` |
| An answer to someone's text | `Reply` |
| Something rarely needed | `Disclosure` |
| Previous and next | `Pager` |
| Ideas, events, thoughts, a candidate's name | `IdeaList`, `EventList`, `ThoughtList`, `CandidateName` |
| Who wrote a post, with delete and report | `PostFooter` |
| Reported and hidden posts | `ModerationSections` |

### Buttons and forms

| For | Use |
|---|---|
| The main action | `Button` |
| Any other action | `Button variant="secondary"` |
| A minor action, such as delete | `TextButton` |
| A row of buttons | `Actions` |
| Sharing | `ShareButton` |
| A form with its submit button | `Form` with `onSubmit`, `submit`, `processing` |
| Text box, list or long text | `Field` with `as="select"` or `as="textarea"` |
| Fields that belong together | `FieldGroup` |
| A tick box | `Checkbox` |
| An error that belongs to no single field | `FieldError` |
| Choosing or finding an area | `PlacePicker`, `AreaSearch` |

### Pictures

| For | Use |
|---|---|
| An icon | `Icon`. Add new ones to `Icon.jsx`, and don't install an icon package |
| A photo | `Photo` |

## The look

These values live in the components. You only need them when you write a new one.

- **Colour:** Tailwind's gray palette only, each with a `dark:` partner. Text is `gray-900`/`100`, `gray-700`/`300` or `gray-600`/`400`. Lines are `gray-200`/`800`.
- **Font:** the reader's system font. Page titles are `text-3xl font-bold`, section titles `text-xl font-semibold` and card titles `text-base font-semibold`.
- **Boxes:** `rounded-lg border p-4`. Buttons and fields are `rounded-md` and at least 44px tall (`min-h-11`).
- **Spacing:** `mt-10` between sections, `space-y-3` between cards and `space-y-5` between fields.

## Before you finish

- Text is in `app/frontend/locales/en.json`, not in the component.
- The page works from 320px wide, in light and dark, and by keyboard.
- Each page has one `h1`, and heading levels aren't skipped.
- `npm run lint` passes.

## Example

```jsx
export default function Example({ ideas, pages }) {
  return (
    <PageContainer>
      <PageHeader title={t("example.title")} subtitle={t("example.intro")} />
      <Actions><Button to="/ideas/new">{t("ideas.share")}</Button></Actions>
      <Section title={t("example.latest")}>
        <IdeaList ideas={ideas} pages={pages} path="/example" />
      </Section>
    </PageContainer>
  );
}
```
