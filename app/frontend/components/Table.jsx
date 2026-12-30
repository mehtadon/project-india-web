// Rows and columns, in a box that scrolls sideways on small screens.
// `headings` name the columns; each row is { key, cells }.
export default function Table({ label, headings, rows }) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className="overflow-x-auto rounded-lg border border-line">
      <table className="w-full min-w-[640px] border-collapse text-[15px] leading-[22px]">
        <thead>
          <tr>
            {headings.map((heading) => (
              <th key={heading} scope="col" className="border-b border-line bg-subtle px-4 py-3 text-left text-[13px] leading-4 font-semibold whitespace-nowrap text-fg-3">{heading}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="border-b border-line last:border-b-0">
              {row.cells.map((cell, i) => <td key={i} className="px-4 py-3.5 align-top break-words">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
