// Things to do in order, numbered, with a line joining the numbers. Use with Step.
export default function Steps({ children }) {
  return <ol className="flex flex-col">{children}</ol>;
}

// One step: its number, its title and what to do.
export function Step({ id, number, title, children }) {
  return (
    <li id={id} className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-4 pb-12 before:absolute before:top-12 before:bottom-2 before:left-[19px] before:w-0.5 before:rounded-full before:bg-line last:pb-0 last:before:hidden sm:grid-cols-[48px_minmax(0,1fr)] sm:gap-6 sm:before:top-14 sm:before:left-[23px]">
      <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-fg font-display text-lg font-bold text-page tabular-nums sm:size-12 sm:text-xl">{number}</span>
      <div className="flex min-w-0 flex-col gap-4 pt-1.5">
        <h2 className="type-h2">{title}</h2>
        {children}
      </div>
    </li>
  );
}
