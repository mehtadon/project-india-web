export default function Table({ headings, rows }) {
  return (
    <table className="w-full table-fixed text-left text-sm break-words">
      <thead>
        <tr className="border-b border-gray-300 text-gray-900 dark:border-gray-700 dark:text-gray-100">
          {headings.map((heading) => <th key={heading} className="py-2 pr-3 font-semibold">{heading}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((cells) => (
          <tr key={cells[0]} className="border-b border-gray-200 align-top text-gray-700 dark:border-gray-800 dark:text-gray-300">
            {cells.map((cell, i) => <td key={i} className="py-2 pr-3">{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
