import { Link } from "@tanstack/react-router";
import { BarChart3, Flag, Home, Sparkles, UserRound } from "lucide-react";

const items = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/play", label: "Play", icon: Flag },
  { to: "/caddie", label: "Caddie", icon: Sparkles },
  { to: "/stats", label: "Stats", icon: BarChart3 },
  { to: "/profile", label: "Profile", icon: UserRound },
] as const;

export function BottomNav() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:inset-x-auto md:top-0 md:left-0 md:w-24 md:border-t-0 md:border-r"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5 md:mt-24 md:flex md:flex-col md:gap-2">
        {items.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <Link
              to={to}
              className="flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-semibold text-muted-foreground transition-colors data-[status=active]:text-primary"
              activeProps={{ "aria-current": "page" }}
            >
              {({ isActive }) => (
                <>
                  <span className={`flex h-8 w-12 items-center justify-center rounded-full ${isActive ? "bg-accent" : ""}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  {label}
                </>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
