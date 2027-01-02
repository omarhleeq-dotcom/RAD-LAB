import type { Metadata } from "next";
import ar from "../../messages/ar.json";
import en from "../../messages/en.json";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

/**
 * Unmatched URLs (the static host serves this as `404.html`). It cannot know the visitor's locale, so it is bilingual:
 * both languages, each with its own `lang`/`dir`. The top preview banner was removed (D1/D2); noindex stays on it.
 */
export const metadata: Metadata = { title: "404 — RAD-LAB", robots: { index: false, follow: false } };

export default function GlobalNotFound() {
  const langs = [
    { code: "en", dir: "ltr", m: en },
    { code: "ar", dir: "rtl", m: ar },
  ] as const;
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col bg-paper text-ink antialiased">
        <header className="site-chrome border-b border-line bg-panel">
          <div className="mx-auto flex min-h-[4.75rem] max-w-7xl items-center px-4 py-3 sm:px-6">
            <span dir="ltr" className="site-logo">
              <span>RAD<span>·</span>LAB</span>
            </span>
          </div>
        </header>
        <main id="main-content" className="platform-page mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-4 py-10 sm:py-16">
          {langs.map(({ code, dir, m }) => (
            <section
              key={code}
              lang={code}
              dir={dir}
              data-testid={`not-found-${code}`}
              className="not-found-card rounded-2xl border border-line bg-panel p-6 sm:p-8"
            >
              <p aria-hidden="true" className="not-found-code">404</p>
              <h1 className="mt-2 text-2xl font-bold">{m.notFound.title}</h1>
              <p className="mt-2 text-base text-muted">{m.notFound.body}</p>
              <p className="mt-5">
                <a
                  href={`/${code}`}
                  className="inline-flex min-h-11 items-center rounded-lg bg-brand px-5 py-2.5 font-semibold text-on-brand transition-colors hover:bg-brand-strong"
                >
                  {m.common.backHome}
                </a>
              </p>
            </section>
          ))}
        </main>
        <footer className="site-chrome border-t border-line bg-panel">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 sm:px-6">
            {langs.map(({ code, dir, m }) => (
              <p key={code} role="note" lang={code} dir={dir} className="text-sm text-muted">
                <a href={`/${code}/credits`} className="inline-flex min-h-11 items-center text-brand underline hover:text-brand-strong">
                  {m.common.creditsLink}
                </a>
              </p>
            ))}
          </div>
        </footer>
      </body>
    </html>
  );
}
