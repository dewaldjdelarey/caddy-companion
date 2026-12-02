export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return <img src="/caddy-mark.svg" alt="" aria-hidden="true" className={className} />;
}

export function BrandLockup() {
  return (
    <div className="flex items-center gap-2">
      <BrandMark />
      <span className="font-display text-lg font-extrabold tracking-tight">CADDY APP</span>
    </div>
  );
}
