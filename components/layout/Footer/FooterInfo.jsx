import Link from 'next/link';

// "Information" column. Terms, Privacy and Cookies link nowhere in legacy ("#"); Contact's target
// depends on the page (see SiteFooter).
export function FooterInfo({ links, classes }) {
  return (
    <div>
      <h5 className={classes.heading}>Information</h5>
      <ul className={classes.list}>
        {links.map(({ id, label, href }) => (
          <li key={id} className={classes.item}>
            <Link href={href} className={classes.link}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
