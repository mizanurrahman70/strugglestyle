// Legacy icon: heart (proof stats, "our team"). Default attributes match the legacy markup; pass props to override.
export function HeartIcon(props) {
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
      <path d="M12 21c-4.5-2.5-8-6-8-10.5A4.5 4.5 0 0112 8a4.5 4.5 0 018 2.5c0 4.5-3.5 8-8 10.5z" />
    </svg>
  );
}
