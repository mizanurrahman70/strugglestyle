// Legacy icon: Sustainability focus: minimizing waste. Default attributes match the legacy markup; pass props to override.
export function RecycleIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M7 7h8l-2-2.5M15 7l-2 2.5" />
      <path d="M17 11l3 5h-5M20 16l-1.5 2.5" />
      <path d="M12 20H5l3-5M5 20l1.5 1.5" transform="translate(0 -2)" />
    </svg>
  );
}
