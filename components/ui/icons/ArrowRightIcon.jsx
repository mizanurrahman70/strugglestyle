// Legacy icon: CTA arrow (header, buttons, card "go"). Default attributes match the legacy markup; pass props to override.
export function ArrowRightIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
