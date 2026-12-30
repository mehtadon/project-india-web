import { useEffect, useRef, useState } from "react";
import Button from "./Button";
import { t } from "../lib/i18n";

// Opens a <dialog> as a modal when it appears. When it goes, focus returns to what had it before,
// such as the button that opened it, so keyboard users carry on where they were.
export function useModal(onOpen) {
  const dialog = useRef(null);
  useEffect(() => {
    const node = dialog.current;
    const before = document.activeElement;
    node.showModal();
    onOpen?.();
    return () => { if (node.open) node.close(); before?.focus?.(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return dialog;
}

// Asks before anything permanent: the question with its consequence, then two buttons.
// The safe one comes first; the other says exactly what it does. On a phone it rises from the bottom.
function ConfirmDialog({ question, confirm, tone, onClose }) {
  const dialog = useModal();

  return (
    <dialog
      ref={dialog}
      aria-labelledby="confirm-question"
      onCancel={(event) => { event.preventDefault(); onClose(false); }}
      onClick={(event) => event.target === dialog.current && onClose(false)}
      className="m-0 mt-auto w-full max-w-none rounded-t-lg bg-page p-6 pb-7 text-fg shadow-3 backdrop:bg-scrim sm:m-auto sm:max-w-[440px] sm:rounded-lg sm:pb-6"
    >
      <h2 id="confirm-question" className="type-h3">{question}</h2>
      <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={() => onClose(false)} className="w-full sm:w-auto">{t("common.cancel")}</Button>
        <Button variant={tone} onClick={() => onClose(true)} className="w-full sm:w-auto">{confirm}</Button>
      </div>
    </dialog>
  );
}

// `ask({ question, confirm, tone })` resolves to true when the reader confirms. Render `dialog` somewhere.
// `tone` is danger for deleting, removing or withdrawing, and primary for anything else.
export function useConfirm() {
  const [request, setRequest] = useState(null);
  const ask = ({ question, confirm, tone = "danger" }) => new Promise((resolve) => setRequest({ question, confirm, tone, resolve }));
  const close = (ok) => { request.resolve(ok); setRequest(null); };
  const dialog = request && <ConfirmDialog question={request.question} confirm={request.confirm} tone={request.tone} onClose={close} />;
  return [ask, dialog];
}

// A button that asks first. `confirm` is the text of the button in the question, which says what it does.
export default function ConfirmButton({ question, confirm, tone, onConfirm, children, ...props }) {
  const [ask, dialog] = useConfirm();
  return (
    <>
      <Button {...props} onClick={async () => (await ask({ question, confirm: confirm || children, tone })) && onConfirm()}>{children}</Button>
      {dialog}
    </>
  );
}
