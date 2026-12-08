// The hamburger button shown at ≤1100px (three bars, legacy markup).
export function Burger({ open, onToggle, classes }) {
  return (
    <button
      className={classes.burger}
      id="burger"
      aria-label="Open menu"
      aria-expanded={open}
      aria-controls="mnav"
      onClick={onToggle}
    >
      <span className={classes.burgerBar} />
      <span className={classes.burgerBar} />
      <span className={classes.burgerBar} />
    </button>
  );
}
