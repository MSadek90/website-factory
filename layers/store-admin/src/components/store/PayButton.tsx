"use client";
import { useState } from "react";
import { payOrder } from "@/lib/checkout-actions";
import { storeUi } from "@/lib/store-ui";

export function PayButton({ token, failed }: { token: string; failed: boolean }) {
  const [error, setError] = useState(failed ? storeUi.payFailed : "");
  const [busy, setBusy] = useState(false);
  async function pay() {
    setBusy(true);
    const result = await payOrder(token).catch(() => ({ error: storeUi.payFailed }));
    if ("url" in result) return window.location.assign(result.url);
    setError(result.error);
    setBusy(false);
  }
  return (
    <div className="grid justify-items-start gap-3">
      {error && <p role="alert">{error}</p>}
      <div className="flex flex-wrap gap-3">
        <button onClick={pay} disabled={busy} className="btn bg-primary text-on-primary">{storeUi.payNow}</button>
        <button onClick={() => window.location.reload()} className="btn border border-current">{storeUi.refresh}</button>
      </div>
    </div>
  );
}
