import { getProjects } from "@/content/projects";
import { getFolder, layouts, site, type FinderFolder, type LayoutName } from "@/content/site";
import { structuredData } from "@/lib/structured-data";

import { Desktop } from "./desktop";
import { Dock } from "./dock";
import { Hero } from "./hero";
import { DesktopLayoutProvider } from "./layout-context";
import { MenuBar } from "./menu-bar";
import { WindowLayer } from "./window-layer";
import { WindowProvider } from "./window-manager";

/**
 * Projects only appear inside Finder windows after a click, so this list repeats them for screen
 * readers (and, as a side effect, search engines). It is visually hidden, not hidden from either.
 */
function WorkIndex({ layout }: { layout: LayoutName }) {
  // Folders in sidebar order, with "Others" expanded into the folders it holds.
  const sections = layouts[layout].sidebar.flatMap((f) =>
    f.children ? f.children.map((id) => getFolder(id) as FinderFolder) : [f],
  );
  return (
    <nav aria-label="Selected work" className="sr-only">
      <h2>Selected work</h2>
      {sections.map((folder) => {
        const list = getProjects(folder.id);
        if (list.length === 0) return null;
        return (
          <section key={folder.id}>
            <h3>{folder.sidebarLabel}</h3>
            <ul>
              {list.map((p) => (
                <li key={p.id}>
                  {p.behance ? <a href={p.behance}>{p.title}</a> : p.title}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <p>
        More work on <a href={site.behance}>Behance</a>. Contact:{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </nav>
  );
}

/** The whole desktop page. `layout` picks which folders it shows (see `layouts` in site.ts). */
export function PortfolioPage({ layout }: { layout: LayoutName }) {
  return (
    <DesktopLayoutProvider name={layout}>
      <WindowProvider>
        <MenuBar />
        <main className="relative min-h-dvh overflow-hidden pt-[calc(34px+12vh)] pb-32 desk:p-0">
          {/*
            Desktop stage: keeps the 1512 × 982 Figma frame's proportions and scales to fit the
            viewport. `--u` is one design pixel, so Figma coordinates map 1:1 at 1512 × 982.
          */}
          <div className="desk:absolute desk:inset-0 desk:m-auto desk:aspect-[1512/982] desk:w-[min(100vw,calc(100dvh*1512/982))] desk:[container-type:inline-size]">
            <div className="[--u:calc(100cqw/1512)] desk:absolute desk:inset-0">
              <Hero />
              <Desktop />
            </div>
          </div>
          <WorkIndex layout={layout} />
        </main>
        <WindowLayer />
        <Dock />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c"),
          }}
        />
      </WindowProvider>
    </DesktopLayoutProvider>
  );
}
