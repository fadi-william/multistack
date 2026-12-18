export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 30" aria-hidden className={className}>
      <rect x="3" y="3" width="18" height="6" rx="2" fill="#6D28D9" />
      <rect x="6" y="12" width="18" height="6" rx="2" fill="#8B5CF6" />
      <rect x="9" y="21" width="18" height="6" rx="2" fill="#C4B5FD" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark className="size-7" />
      <span className="font-heading text-lg font-bold tracking-tight">Multistack</span>
    </span>
  );
}
