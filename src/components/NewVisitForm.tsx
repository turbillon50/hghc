"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "./Icon";

const labelClass =
  "mb-2 block text-[11px] font-semibold uppercase tracking-tight text-on-surface-variant";
const fieldClass =
  "w-full border-b border-outline/30 bg-surface-container-low px-0 py-3 text-on-background outline-none transition-colors placeholder:text-on-surface-variant/40 focus:border-primary";

export function NewVisitForm() {
  const router = useRouter();
  const [validity, setValidity] = useState<"24h" | "once">("24h");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => {
      setStatus("done");
      setTimeout(() => router.push("/pass/vst_001"), 600);
    }, 1100);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-gutter">
      <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
        <div className="md:col-span-2">
          <label className={labelClass}>Visitor name</label>
          <input className={fieldClass} placeholder="Full name of the visitor" required />
        </div>

        <div>
          <label className={labelClass}>Visitor type</label>
          <select className={`${fieldClass} appearance-none`} defaultValue="Family">
            <option>Family</option>
            <option>Friend</option>
            <option>Service</option>
            <option>Rideshare</option>
            <option>Delivery</option>
          </select>
        </div>

        <div className="opacity-80">
          <label className={labelClass}>Destination</label>
          <div className="flex items-center gap-2 border-b border-outline-variant/50 py-3">
            <Icon name="apartment" size={20} className="text-primary" />
            <span className="font-medium text-on-background">Torre A — 502</span>
          </div>
        </div>

        <div>
          <label className={labelClass}>Access date</label>
          <input type="date" className={fieldClass} required />
        </div>

        <div>
          <label className={labelClass}>Access time</label>
          <input type="time" className={fieldClass} required />
        </div>

        <div>
          <label className={labelClass}>Validity period</label>
          <div className="flex gap-2 py-1">
            <Chip active={validity === "24h"} onClick={() => setValidity("24h")}>
              24 hours
            </Chip>
            <Chip active={validity === "once"} onClick={() => setValidity("once")}>
              One-time
            </Chip>
          </div>
        </div>

        <div>
          <label className={labelClass}>Vehicle plate (optional)</label>
          <input className={`${fieldClass} uppercase placeholder:normal-case`} placeholder="AAA-0000" />
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>Comments</label>
          <textarea
            rows={2}
            className={`${fieldClass} resize-none`}
            placeholder="Instructions for security staff..."
          />
        </div>
      </div>

      <div className="flex justify-center pt-6">
        <span className="h-px w-12 bg-outline-variant/50" />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={status !== "idle"}
          className={`flex w-full items-center justify-center gap-3 rounded-lg py-5 font-display text-base font-bold uppercase tracking-[0.15em] text-on-primary shadow-[0_10px_30px_rgba(242,202,80,0.2)] transition-all active:scale-[0.98] ${
            status === "done" ? "bg-success" : "metallic-shine animate-shine"
          }`}
        >
          {status === "loading" && (
            <>
              <Icon name="progress_activity" className="animate-spin" />
              Processing
            </>
          )}
          {status === "idle" && (
            <>
              Generate QR
              <Icon name="qr_code_2" fill />
            </>
          )}
          {status === "done" && (
            <>
              <Icon name="check_circle" fill />
              Pass ready
            </>
          )}
        </button>
        <p className="mt-5 text-center text-[10px] uppercase tracking-widest text-on-surface-variant/50">
          Encrypted secure access via HANS protocols
        </p>
      </div>
    </form>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all active:scale-95 ${
        active
          ? "border-primary text-primary"
          : "border-outline/30 text-on-surface-variant hover:border-primary/50"
      }`}
    >
      {children}
    </button>
  );
}
