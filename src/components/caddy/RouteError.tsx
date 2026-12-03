import { useRouter, type ErrorComponentProps } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  const message = error instanceof Error ? error.message : "Please try again in a moment.";
  return (
    <div role="alert" className="rounded-2xl border border-destructive/30 bg-card p-6">
      <h2 className="font-display text-xl font-bold">We couldn't load this page</h2>
      <p className="mt-2 text-sm text-muted-foreground">{message}</p>
      <Button className="mt-5 rounded-full" onClick={() => { void router.invalidate(); reset(); }}>Try again</Button>
    </div>
  );
}

export function RouteNotFound() {
  return <p role="status" className="text-muted-foreground">This page isn't available.</p>;
}
