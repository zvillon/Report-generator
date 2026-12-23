type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="8" className="fill-primary" />
      <g className="fill-surface">
        <rect x="8" y="17" width="4" height="8" rx="1.5" />
        <rect x="14" y="12" width="4" height="13" rx="1.5" />
      </g>
      <rect
        x="20"
        y="7"
        width="4"
        height="18"
        rx="1.5"
        className="fill-accent"
      />
    </svg>
  );
}
