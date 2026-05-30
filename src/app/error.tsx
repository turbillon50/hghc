"use client";

import { Button } from "@/components/Button";
import { Icon } from "@/components/Icon";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-error/20 bg-error-container/20">
        <Icon name="error" size={40} className="text-error" />
      </div>
      <div>
        <h1 className="font-display text-2xl font-semibold text-on-background">
          Something went wrong
        </h1>
        <p className="mt-2 max-w-sm text-on-surface-variant/70">
          A temporary issue interrupted the request. Please try again.
        </p>
      </div>
      <Button onClick={reset}>
        <Icon name="refresh" size={20} />
        Retry
      </Button>
    </div>
  );
}
