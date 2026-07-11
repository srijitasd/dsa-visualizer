import Link from "next/link";
import ThemeToggle from "@/components/controls/ThemeToggle";

// Sticky, glassy top bar shown on every page.
export default function NavBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-edge glass">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg brand-gradient text-sm font-bold text-white shadow-lg shadow-black/20">
            {"</>"}
          </span>
          <span className="text-[15px] font-semibold tracking-tight">
            DSA <span className="brand-text">Visualizer</span>
          </span>
        </Link>

        <nav className="flex items-center gap-2">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-lg px-3 py-1.5 text-sm text-foreground/60 transition-colors hover:bg-surface-strong hover:text-foreground sm:block"
          >
            Docs
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
