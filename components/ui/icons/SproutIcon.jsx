// Legacy icon: sprout (proof stats, "monthly capacity"). Default attributes match the legacy markup; pass props to override.
export function SproutIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 21V12" />
      <path d="M12 12c0-4 3-7 8-7 0 5-3 8-8 7z" />
      <path d="M12 15c0-3-2.5-5.5-7-5.5 0 4 2.5 6.5 7 5.5z" />
    </svg>
  );
}
