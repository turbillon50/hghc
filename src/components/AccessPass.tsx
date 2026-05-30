"use client";

import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import type { Visit } from "@/lib/types";
import { Icon } from "./Icon";

/** "Digital Jewel" access pass — real, scannable QR framed in gold. */
export function AccessPass({ visit }: { visit: Visit }) {
  const [copied, setCopied] = useState(false);

  const payload = JSON.stringify({
    sys: "HANS",
    code: visit.accessCode,
    name: visit.visitorName,
    dest: visit.destination,
    valid: `${visit.date} ${visit.validFrom}-${visit.validUntil}`,
  });

  async function share() {
    const data = {
      title: "HANS SYSTEM Access Pass",
      text: `Visitor pass for ${visit.visitorName} — ${visit.destination}`,
      url: typeof window !== "undefined" ? window.location.href : "",
    };
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch {
        /* user dismissed */
      }
    }
    await navigator.clipboard.writeText(data.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="mb-stack-md flex flex-col items-center text-center animate-fade-up">
        <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-primary/20 bg-primary/10 metalic-glow">
          <Icon name="check_circle" fill size={36} className="text-primary" />
        </div>
        <h1 className="font-display text-2xl font-semibold text-on-background">Access Granted</h1>
        <p className="mt-1 text-xs uppercase tracking-widest text-on-surface-variant/70">
          Digital visitor pass generated
        </p>
      </div>

      <div className="glass-card metalic-glow relative overflow-hidden rounded-xl p-8 shadow-[0_40px_80px_rgba(0,0,0,0.45)] animate-fade-up">
        <div className="absolute right-4 top-4 flex animate-subtle-pulse items-center gap-2 rounded-full border border-primary/30 bg-primary/20 px-3 py-1">
          <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_rgb(var(--primary))]" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
            Active
          </span>
        </div>

        {/* QR — gold gradient frame */}
        <div className="mx-auto mb-stack-md mt-4 w-fit rounded-xl bg-gradient-to-br from-primary-container via-primary to-on-primary-fixed p-[2px]">
          <div className="rounded-[10px] bg-white p-4">
            <QRCodeSVG
              value={payload}
              size={224}
              level="H"
              marginSize={0}
              imageSettings={{
                src:
                  "data:image/svg+xml;utf8," +
                  encodeURIComponent(
                    `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48'><rect width='48' height='48' rx='8' fill='%23131313'/><text x='24' y='30' font-family='sans-serif' font-size='14' font-weight='800' fill='%23f2ca50' text-anchor='middle'>HANS</text></svg>`,
                  ),
                height: 44,
                width: 44,
                excavate: true,
              }}
            />
          </div>
        </div>

        <div className="space-y-stack-sm border-t border-outline-variant/20 pt-stack-md">
          <div className="flex items-end justify-between gap-4">
            <Field label="Visitor" value={visit.visitorName} />
            <Field label="Destination" value={visit.destination} align="right" accent />
          </div>

          <div className="rounded-lg border border-outline-variant/10 bg-surface-container-low/50 p-4">
            <p className="mb-2 text-[11px] uppercase tracking-widest text-on-surface-variant/60">
              Validity window
            </p>
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 font-medium text-on-background">
                <Icon name="calendar_today" size={16} className="text-primary" />
                {visit.date}
              </span>
              <span className="flex items-center gap-2 font-medium text-on-background">
                <Icon name="schedule" size={16} className="text-primary" />
                {visit.validFrom} – {visit.validUntil}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-stack-md space-y-stack-sm">
          <button
            onClick={share}
            className="flex w-full items-center justify-center gap-2 rounded-xl gold-gradient py-4 font-semibold text-on-primary shadow-[0_8px_20px_rgba(115,92,0,0.35)] transition-transform active:scale-[0.98]"
          >
            <Icon name={copied ? "check" : "share"} />
            {copied ? "Link copied" : "Share access pass"}
          </button>
          <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-outline-variant/40 py-4 font-medium text-on-surface-variant transition-colors hover:bg-surface-container-high">
            <Icon name="wallet" />
            Save to wallet
          </button>
        </div>
      </div>

      <p className="mx-auto mt-stack-lg max-w-xs px-4 text-center text-[11px] uppercase tracking-wider text-on-surface-variant/40">
        Uniquely generated for {visit.visitorName}. Unauthorized sharing may lead to permanent
        access revocation.
      </p>
    </div>
  );
}

function Field({
  label,
  value,
  align,
  accent,
}: {
  label: string;
  value: string;
  align?: "right";
  accent?: boolean;
}) {
  return (
    <div className={align === "right" ? "text-right" : ""}>
      <p className="text-[11px] uppercase tracking-widest text-on-surface-variant/60">{label}</p>
      <p className={`font-display text-lg ${accent ? "text-primary" : "text-on-background"}`}>
        {value}
      </p>
    </div>
  );
}
