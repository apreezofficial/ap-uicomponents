"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { Check, Copy, Terminal } from "lucide-react";

type Status = "idle" | "error" | "done" | "failed";

/** An install-command field with a copy button. Nothing leaves the browser. */
export function PillForm({
  command = "npx ap-ui add button",
  label = "Copy command",
}: {
  command?: string;
  label?: string;
}) {
  const id = useId();
  const [value, setValue] = useState(command);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status !== "done") return;
    const t = setTimeout(() => setStatus("idle"), 2600);
    return () => clearTimeout(t);
  }, [status]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!value.trim()) {
      setStatus("error");
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      setStatus("done");
    } catch {
      // Fallback for browsers that block the Clipboard API: select and copy.
      const el = document.getElementById(`${id}-in`) as HTMLInputElement | null;
      el?.select();
      setStatus(document.execCommand("copy") ? "done" : "failed");
    }
  }

  return (
    <div className="pf">
      <form className="hx-entry" onSubmit={onSubmit} noValidate>
        <Terminal
          aria-hidden="true"
          size={16}
          strokeWidth={1.6}
          className="hx-entry-icon"
        />
        <label htmlFor={`${id}-in`} className="sr-only">
          Install command
        </label>
        <input
          id={`${id}-in`}
          type="text"
          spellCheck={false}
          autoComplete="off"
          value={value}
          aria-invalid={status === "error"}
          aria-describedby={`${id}-status`}
          onChange={(e) => {
            setValue(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
        />
        <button type="submit" className="hx-submit">
          {status === "done" ? (
            <>
              <Check aria-hidden="true" size={15} strokeWidth={2} /> Copied
            </>
          ) : (
            <>
              <Copy aria-hidden="true" size={15} strokeWidth={1.8} />
              {label}
            </>
          )}
        </button>
      </form>
      <p
        id={`${id}-status`}
        className="hx-status"
        data-state={status === "failed" ? "error" : status}
        role="status"
        aria-live="polite"
      >
        {status === "error" && "Type a command to copy."}
        {status === "done" && "Copied. Paste it in your terminal."}
        {status === "failed" &&
          "Couldn\u2019t reach the clipboard. Select the text and copy it by hand."}
      </p>
    </div>
  );
}
