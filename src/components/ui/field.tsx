"use client";
import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "./index";
export function Field({
  command = "npx ap-ui add button",
}: {
  command?: string;
}) {
  const [value, setValue] = useState(command);
  const [status, setStatus] = useState("Copies the install command.");
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("Copied. Ready for your terminal.");
      setCopied(true);
    } catch {
      setStatus("Select the command and copy it manually.");
    }
  }
  return (
    <div className="field-block">
      <div className="field">
        <input
          aria-label="Install command"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setStatus("Copies the install command.");
          }}
          spellCheck={false}
        />
        <Button size="lg" onClick={copy}>
          {copied ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      <p className="type-annotation" role="status">
        {status}
      </p>
    </div>
  );
}
