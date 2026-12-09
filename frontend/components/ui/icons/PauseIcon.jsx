// Legacy icon: hero pause button (.i-pause). Default attributes match the legacy markup; pass props to override.
export function PauseIcon(props) {
  return (
    <svg viewBox="0 0 12 12" {...props}>
      <rect x="2" y="1.5" width="2.6" height="9" rx=".6" />
      <rect x="7.4" y="1.5" width="2.6" height="9" rx=".6" />
    </svg>
  );
}
