type IconProps = {
  className?: string;
};

export function CheckIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={className}
    >
      <path d="m4 10 4 4 8-8" />
    </svg>
  );
}

export function TruckIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="9" width="17" height="13" rx="2" />
      <path d="M20 13h5l4 4v5h-9" />
      <circle cx="9" cy="24" r="2.5" />
      <circle cx="24" cy="24" r="2.5" />
    </svg>
  );
}

export function CashIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="9" width="24" height="15" rx="3" />
      <circle cx="16" cy="16.5" r="3.5" />
    </svg>
  );
}

export function ShieldIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 4 6 8v8c0 6 4 10 10 12 6-2 10-6 10-12V8z" />
      <path d="m11.5 16 3.5 3.5 6-6.5" />
    </svg>
  );
}

export function ReturnIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 16a10 10 0 1 0 3-7" />
      <path d="M6 5v6h6" />
    </svg>
  );
}

export function SuccessIcon({ className }: IconProps) {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      aria-hidden="true"
      className={className}
    >
      <circle cx="28" cy="28" r="25" />
      <path d="m17 29 8 8 14-16" />
    </svg>
  );
}

export function MiniTruckIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 6h11v11H2z" />
      <path d="M13 10h4l4 4v3h-8" />
      <circle cx="6.5" cy="19" r="1.8" />
      <circle cx="17.5" cy="19" r="1.8" />
    </svg>
  );
}

export function MiniReturnIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 12a8 8 0 1 0 2.5-5.8" />
      <path d="M4 4v5h5" />
    </svg>
  );
}

export function MiniShieldIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3 4 6v6c0 4.5 3 7.6 8 9 5-1.4 8-4.5 8-9V6z" />
      <path d="m8.5 12 2.5 2.5 4.5-4.8" />
    </svg>
  );
}
