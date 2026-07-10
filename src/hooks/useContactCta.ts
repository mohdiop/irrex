"use client";

import { useCallback } from "react";
import { useRouter } from "@/i18n/navigation";

/* every contact CTA on the site routes to the dedicated /contact page */
export function useContactCta() {
  const router = useRouter();
  const open = useCallback(() => router.push("/contact"), [router]);
  return { open };
}
