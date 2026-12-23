import type { ReactNode } from "react";

interface AppProvidersProps {
  children: ReactNode;
}

/**
 * Centralised location for future global providers.
 * Intentionally kept as a Server Component until client providers are required.
 */
export function AppProviders({ children }: AppProvidersProps) {
  return <>{children}</>;
}
