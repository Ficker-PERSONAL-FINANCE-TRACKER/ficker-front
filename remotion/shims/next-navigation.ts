import type React from "react";

/** Shim de `next/navigation`: hooks/rotinas no-op para o render do Remotion. */
export const useRouter = () => ({
  push: () => {},
  replace: () => {},
  back: () => {},
  forward: () => {},
  refresh: () => {},
  prefetch: () => {},
});

// Cada cena define a rota ativa em globalThis.__fickerPath (para o item
// selecionado no CustomMenu real). Default "/" (Início).
export const usePathname = () => (globalThis as any).__fickerPath ?? "/";
export const useSearchParams = () => new URLSearchParams();
export const useParams = () => ({} as Record<string, string>);
export const redirect = (_url: string) => {};
export const notFound = () => {};
export const useServerInsertedHTML = (_callback: () => React.ReactNode) => {};
