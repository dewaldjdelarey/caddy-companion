import { createFileRoute, Link } from "@tanstack/react-router";
import { Flag, Sparkles, Trophy } from "lucide-react";

import courseImage from "@/assets/caddy-course.jpg";
import { BrandLockup } from "@/components/caddy/Brand";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CADDY APP — Your scorecard. Your caddie. Your game." },
      { name: "description", content: "A premium golf companion for scorekeeping, rounds with friends, club advice and handicap tracking." },
      { property: "og:title", content: "CADDY APP — Your scorecard. Your caddie. Your game." },
      { property: "og:description", content: "A premium golf companion for scorekeeping, rounds with friends, club advice and handicap tracking." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-primary text-primary-foreground">
      <img src={courseImage} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/80 to-primary/30" />
      <div className="relative mx-auto flex min-h-screen max-w-xl flex-col px-6 py-8">
        <BrandLockup />
        <div className="mt-auto">
          <p className="text-sm font-semibold tracking-widest text-brand-accent uppercase">Premium golf companion</p>
          <h1 className="mt-3 font-display text-5xl font-extrabold leading-[1.05] tracking-tight">
            Your scorecard. Your caddie. Your game.
          </h1>
          <ul className="mt-8 space-y-3 text-primary-foreground/85">
            <li className="flex items-center gap-3"><Flag className="h-5 w-5 text-brand-accent" aria-hidden="true" />Digital scorekeeping and rounds with friends</li>
            <li className="flex items-center gap-3"><Sparkles className="h-5 w-5 text-brand-accent" aria-hidden="true" />Personal club recommendations</li>
            <li className="flex items-center gap-3"><Trophy className="h-5 w-5 text-brand-accent" aria-hidden="true" />Handicap tracking</li>
          </ul>
          <div className="mt-10 grid gap-3">
            <Button asChild className="h-14 rounded-full bg-accent text-base font-bold text-accent-foreground hover:bg-accent/90">
              <Link to="/auth">Get started</Link>
            </Button>
            <Button asChild variant="ghost" className="h-12 rounded-full text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <Link to="/home">I already have an account</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
