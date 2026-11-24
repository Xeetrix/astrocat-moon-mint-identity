import { useEffect, useRef, useState } from "react";

export async function copyText(text: string): Promise<void> {
  if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
  await navigator.clipboard.writeText(text);
}

export function useCopy() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const copy = async (text: string) => {
    if (timer.current) clearTimeout(timer.current);
    setCopied(false);
    setError("");
    try {
      await copyText(text);
      setCopied(true);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Couldn’t copy. Select the text and copy it manually.");
    }
  };
  return { copied, error, copy };
}