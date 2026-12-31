# Design guide

Every page is built from the shared components in `app/frontend/components/`, so that the whole site looks and works the same. This guide is for people and AI agents alike. The look is called Ink Line, after the line of ink put on a voter's finger.

## Rules

1. **Look here first.** If a component does the job, use it.
2. **Pages only arrange things.** In `pages/`, `className` may set spacing and layout (`mt-8`, `grid`, `flex`, `lg:col-span-2`, `text-center`), never colour, type, borders, rounded corners or shadows.
3. **Change the look in one place.** To restyle something, edit its component, not the page.
4. **Need something new?** Add an option to an existing component if it fits. Otherwise make a small new one, use it everywhere it applies, and add it to this guide.
5. **Keep it simple.** One main button per view, short text, and nothing decorative. Lines separate things; a box (`Card`) is only for something people act on, or a form.

`npm run lint` fails when a page breaks rule 2 or uses a plain `<p>`, `<h2>`, `<button>`, `<a>` or similar.

## Which component to use

### Page

| For | Use |
|---|---|
| Page width and the room above and below | `PageContainer` with `width` (wide, medium, text, form, narrow) and `space` (none, s, m, l) |
| The top of a page: crumbs or a link back, title, lead | `PageHeader` with `title`, `lead`, `back={{ to, label }}`, `crumbs`, `eyebrow`, `size`, `action` |
| Where a page sits in an area | `Crumbs` with `items` |
| The top of an area's four pages, with its tabs | `AreaHeader` with `place`, `current` |
| A titled part of a page | `Section` with `title`, `intro`, `size`, `action`, `divided` for a line above |
| A full-width stripe | `Band`, `tone="contrast"` for the dark one |
| Two columns from 1024px wide | `Split` with `layout` (aside, half, head), `asideFirst`. `Sticky` keeps a column in view |
| A long page with a list of its parts beside it | `SideIndex` with `items` |
| A thin line between parts | `Rule` |

`Layout` adds the header, the email check, the footer and the server's messages to every page by itself. `Brand` is the site's name with its mark, and `HeroMark` the big fingertip on the home page.

### Text

| For | Use |
|---|---|
| Any running text | `Text` with `tone` and `size` |
| Text that people typed | `Text written`, which keeps their line breaks |
| A heading outside `PageHeader`, `Section` or `Card` | `Heading` with `level`, and `size` when the look differs from the level |
| A big number, such as a vote count | `Count`. A number with what it counts: `Stat` |
| A link inside text | `TextLink` with `to` for our pages, `href` for other sites |
| A link on its own: on to the next thing, or back | `ArrowLink`, with `back` |
| A small action that looks like a link | `TextButton` |
| Bullets, numbers, ruled rows or ticks | `BulletList` with `items`, `look` |
| Things to do in order | `Steps` and `Step` |
| The home page's plan | `Plan` |
| Labels with values | `Facts` with `items` |
| A table | `Table` with `headings`, `rows` |
| A short label, such as a status | `Badge`, `PhaseBadge`, `ProgressBadge`, `StanceBadge` |
| Blog posts | `MarkdownRenderer` |

`Text` has three tones: `body` (the default), `soft` for descriptions and `muted` for details such as dates, plus `ink`, `danger` and `caution` for their jobs. Its sizes are `lead` (under a page title), `body`, `small`, `caption`, `label` and `over` (small capitals above a title).

### Boxes and lists

| For | Use |
|---|---|
| Something people act on, or a form | `Card` with `tone` (plain, sunk, ink, danger). With `to`, or a `CardLink` on its title, the whole card is a link. `CardIcon` tops a card that offers a choice |
| Rows between lines | `List` and `Row`, with `start` and `end` |
| Something the reader should know | `Notice` with `tone` (info, ink, caution, danger) |
| A section with nothing in it yet | `EmptyState` with `action` |
| Something rarely needed | `Disclosure` |
| Common questions, each opening to its answer | `Questions` with `items` |
| Previous and next pages | `Pager` |
| A short message that floats, such as "Link copied" | `Toast` |
| Asking before anything permanent | `ConfirmButton`, or `useConfirm` to ask from code |
| A person's initials | `Avatar`. We never show people's photos |
| A bar of votes, or how full something is | `Meter`. A row of segments: `Track` |

### Ideas, manifestos, candidates and events

| For | Use |
|---|---|
| Ideas in a list, one idea, an idea's title | `IdeaList`, `IdeaRow`, `IdeaLink` |
| Finding an area | `AreaSearch` |
| Voting on an idea. The votes in words | `VotePanel`, `votesText` |
| How far an idea has come, and its story | `PhaseStatus`, `Story`, `StorySummary` |
| A manifesto's points and how many are done | `ManifestoList`, `ManifestoProgress`, `answersText` |
| Candidates as cards or rows | `CandidateCard`, `CandidateRow`, `candidateDetails` |
| What candidates answered to a point. One candidate's answers | `CandidateAnswers`, `PromiseList` |
| Events as cards, a small card, events that are over | `EventList`, `EventLink`, `FinishedEvents` |
| An event's date. Its volunteers. Volunteering | `DateBlock`, `Volunteers`, `VolunteerPanel` |
| Blog posts in a list | `ThoughtList` |
| A comment, question or update, and an answer to it | `Comment`, `CommentList`, `Reply`, `Byline` |
| Delete for your own posts, report for others' | `PostActions` |
| Reported and hidden posts | `ModerationSections` |

### Buttons and forms

| For | Use |
|---|---|
| Every button and button-like link | `Button` with `variant`: `primary` for a screen's one main action, `secondary`, `tonal`, `quiet`, `danger` and `dangerQuiet` for deleting, `chosen` for the reader's own pick |
| Sharing | `ShareButton` |
| A form with its submit button | `Form` with `onSubmit`, `submit`, `processing`, `errors`, `cancel` |
| Text box, list or long text | `Field` with `as="select"` or `as="textarea"`, `hint`, `error`, `optional`, `icon` |
| One text box with its button beside it | `InlineField` |
| A date and a time | `DateTimeField` |
| One answer out of a few, in boxes. Out of several short ones, as pills | `ChoiceGroup`, `ChipGroup` |
| A tick box. Ticking points from a numbered list | `Checkbox`, `CheckboxList` |
| Fields that belong together | `FieldGroup` |
| A photo or document to upload | `FileField`, with `documents` to allow a PDF |
| Whether someone is registered to vote where they live | `VoterRegistrationField` |
| An error that belongs to no single field | `FieldError` |
| Choosing an area | `PlacePicker` |
| Light or dark | `ThemeToggle` |

### Pictures

| For | Use |
|---|---|
| An icon | `Icon`. Add new ones to `Icon.jsx`, and don't install an icon package |
| The shape of a phase, progress or answer | `Pie`, always next to its word |
| A photo | `Photo` with `ratio` |

## The look

These values live in `app/frontend/entrypoints/application.css` and the components. You only need them when you write a new component.

- **Light and dark:** every colour is a token with a light value and a dark one. The site is dark when `<html>` has the `dark` class, which `ThemeToggle` sets and remembers. A component that uses the tokens below works in both, so it needs no `dark:` classes. `Band tone="contrast"` turns one stripe dark on a light page.
- **Grays:** the page is `page` (`#FFFFFF` / `#0F0F12`), with `subtle` and `muted` for gray backgrounds. Text is `fg` (`#121215` / `#F2F2F4`), `fg-2` for descriptions, `fg-3` for details and `fg-off` for what's switched off. Lines are `line`, `line-strong` and `line-input` for the edges of fields. Tailwind's own palette is switched off, so these are the only grays.
- **Ink violet:** `ink` (`#5235C8` / `#A08BFF`, `ink-hover` `#4328A8` / `#B6A6FF`, with `on-ink` text) for a screen's one main action, the reader's own vote and an idea's progress. `ink-text` is ink for text on the page, `ink-soft` and `ink-line` a pale background and line about the reader, and `ink-ring` the focus ring. Each screen has only a little of it.
- **Red and amber:** for these jobs only, never as decoration. `danger` (`#B4232F` / `#FF8C8C`, with `danger-soft` and `danger-line`) is for errors and for deleting, removing, declining or withdrawing. `caution` (`#8A5300` / `#F2C46D`, with `caution-soft` and `caution-line`) is for warnings and things waiting for a check.
- **Every colour:** never use one to mark a candidate or party, and never let colour alone carry a meaning: say it in words, an icon or a shape too. No other colours and no gradients.
- **Fonts:** headings and numbers in Anek Latin (`font-display`), everything else in Mukta (`font-sans`). Both are free (SIL Open Font License) and served from the app, through `@fontsource`. The type scale is a set of utilities: `type-d1` and `type-d2` for display titles, `type-h1` to `type-h4`, `type-lead`, `type-body` (17px), `type-small`, `type-caption`, `type-label`, `type-label-s`, `type-over` (small capitals) and `type-num` for numbers. Titles grow at 640px and 1024px wide.
- **Corners:** buttons, badges and the search box are pills (`rounded-full`). Fields are `rounded-sm` (10px), notices and small boxes `rounded-md` (14px) and cards `rounded-lg` (20px). `rounded-xs` (6px) is for the smallest marks.
- **Shadows:** only for things that float: `shadow-1` for a sticky panel, `shadow-2` for menus and toasts, `shadow-3` for dialogs.
- **Size:** buttons and fields are 48px tall, large buttons 56px and small ones 44px on phones and 40px from 640px. Text boxes keep 16px type so phones don't zoom.
- **Spacing:** pages are padded 20px on phones, 32px from 640px and 56px from 1024px, up to 1200px wide. Sections are 64px apart on long pages, fields 24px apart in forms.
- **Breakpoints:** mobile first, with `sm:` at 640px and `lg:` at 1024px. Everything works from 320px wide.

## Writing a component

- Never put two classes that set the same thing on one element, such as `border-transparent` in a base and `border-line-input` in a variant, or `hidden` with a component's own `inline-flex`. Tailwind orders its CSS by class name, not by where the class appears, so the wrong one can win. Give each variant its own value instead, and hide a component on small screens with `max-sm:hidden` or `max-lg:hidden`.
- A dialog opens with `useModal` from `Confirm.jsx`, which gives focus back to what opened it when it closes.

## Before you finish

- Text is in `app/frontend/locales/en.json`, not in the component.
- The page works from 320px wide, in light and dark, and by keyboard, with a visible focus ring.
- Each page has one `h1`, and heading levels aren't skipped.
- `npm run lint` passes.

## Example

```jsx
export default function Example({ ideas, pages }) {
  return (
    <PageContainer className="flex flex-col gap-10">
      <PageHeader title={t("example.title")} lead={t("example.intro")} action={<Button to="/ideas/new" icon="plus">{t("ideas.share")}</Button>} />
      <Section title={t("example.latest")}>
        <IdeaList ideas={ideas} pages={pages} path="/example" />
      </Section>
    </PageContainer>
  );
}
```
