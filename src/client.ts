import { getValidationErrors } from "@void/react";
import { useState } from "react";

type Result = { ok: true } | { ok: false; error: { message: string } };

export interface Message {
  ok: boolean;
  text: string;
}

/**
 * Run an action and show its outcome. Pass Void's `action()`: on success it already
 * follows the action's redirect or reloads the page's data, so this must not refresh
 * again. A second refresh here reloads the old URL and undoes the redirect.
 */
export function useRunner() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<Message | null>(null);

  async function run(call: () => Promise<Result>, success = "Saved."): Promise<boolean> {
    setBusy(true);
    setMessage(null);
    try {
      const res = await call();
      if (!res.ok) {
        const fields = getValidationErrors(res.error) ?? getValidationErrors((res.error as { body?: unknown }).body);
        setMessage({ ok: false, text: fields ? Object.values(fields).join(" ") : res.error.message });
        return false;
      }
      setMessage({ ok: true, text: success });
      return true;
    } catch (e) {
      setMessage({ ok: false, text: e instanceof Error ? e.message : String(e) });
      return false;
    } finally {
      setBusy(false);
    }
  }

  return { busy, message, run };
}
