"use client";

import { useLang } from "../providers/LanguageProvider";

export default function ClientReady({
  children,
}: {
  children: React.ReactNode;
}) {
  const { mounted } = useLang();

  if (!mounted) return null; // قبل از Hydration چیزی رندر نشود

  return <>{children}</>;
}
