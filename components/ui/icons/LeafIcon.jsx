// Legacy icon: decorative leaf (proof stats, footer, quote band). Default attributes match the legacy markup; pass props to override.
export function LeafIcon(props) {
  return (
    <svg viewBox="0 0 200 200" fill="currentColor" {...props}>
      <path d="M180 20C80 20 20 70 20 150c0 10 2 20 5 30 10-50 50-90 110-110-50 30-80 70-90 120 90 0 135-70 135-170z" />
    </svg>
  );
}
