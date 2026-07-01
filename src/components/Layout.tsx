import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Radar } from "lucide-react";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--board)]">
      <header className="sticky top-0 z-50 bg-[var(--board)]/95 backdrop-blur border-b border-[var(--board-line)]">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <span className="flex items-center justify-center w-11 h-11 rounded-md bg-[var(--ember)] text-white rotate-[-3deg] group-hover:rotate-0 transition-transform">
              <Radar size={22} />
            </span>

            <div className="text-left">
              <h1 className="font-display text-2xl text-[var(--ink-invert)] tracking-tight">
                Influencer Discovery
              </h1>
              <p className="text-xs text-[var(--ink-soft)] font-mono uppercase tracking-wide">
                Creator scouting board
              </p>
            </div>
          </Link>

          <div className="stamp text-xs text-[var(--ink-soft)] border border-[var(--board-line)] rounded px-3 py-1.5 uppercase">
            Wobb Assignment
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-8">{children}</main>
    </div>
  );
}