import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteLayout } from "../components/site-layout";

function NotFoundComponent() {
  return (
    <SiteLayout>
      <div className="container-page flex min-h-[70vh] items-center justify-center py-24">
        <div className="text-center max-w-md">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Error 404</p>
          <h1 className="mt-4 font-display text-5xl">Nothing here.</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            The page you're looking for has moved on. Let's return to something calmer.
          </p>
          <a href="/" className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition">
            Back home
          </a>
        </div>
      </div>
    </SiteLayout>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <SiteLayout>
      <div className="container-page flex min-h-[70vh] items-center justify-center py-24">
        <div className="max-w-md text-center">
          <h1 className="font-display text-3xl">This page didn't load</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Something went wrong on our end. You can try again or head home.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button
              onClick={() => { router.invalidate(); reset(); }}
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Try again
            </button>
            <a href="/" className="rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-secondary">
              Go home
            </a>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Maison.Verte — Considered Skincare from the World's Best Brands" },
      { name: "description", content: "A curated multi-brand skincare destination. Take our skin ritual quiz for personalized recommendations." },
      { name: "author", content: "Maison.Verte" },
      { property: "og:title", content: "Maison.Verte — Considered Skincare" },
      { property: "og:description", content: "Curated brands, personalized rituals. Discover skincare made with intention." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@300;400;500;600&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <Toaster position="bottom-right" theme="light" toastOptions={{ style: { borderRadius: 12 } }} />
    </QueryClientProvider>
  );
}
