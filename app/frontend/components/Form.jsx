import Button from "./Button";

const widths = { narrow: "max-w-md", normal: "max-w-xl" };

// Every form: its width, spacing and submit button. `submit` is the text on the button.
export default function Form({ onSubmit, submit, processing, variant = "primary", width = "normal", className = "", children }) {
  return (
    <form onSubmit={(event) => { event.preventDefault(); onSubmit(); }} className={`space-y-5 ${widths[width]} ${className}`}>
      {children}
      <Button type="submit" variant={variant} disabled={processing} className="w-full sm:w-auto">{submit}</Button>
    </form>
  );
}
