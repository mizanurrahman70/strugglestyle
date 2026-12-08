import Link from 'next/link';
import { pick } from '@/utils/pick';

// "Information" column. Terms, Privacy and Cookies link nowhere in legacy ("#"); Contact's target
// depends on the page (see SiteFooter).
export function FooterInfo({ links, variant }) {
  return (
    <div>
      <h5
        className={pick(variant, {
          'base home product': 'mb-[18px] text-[15px] font-semibold text-white',
          doc: 'mb-[18px] text-[15px] font-medium text-white',
          article: 'mb-[18px] font-body text-[15px] font-semibold text-white',
        })}
      >
        Information
      </h5>
      <ul className={pick(variant, { 'base home doc product': 'grid list-none gap-[11px]', article: 'list-none' })}>
        {links.map(({ id, label, href }) => (
          <li
            key={id}
            className={pick(variant, {
              'base home doc product': undefined,
              article: 'mb-[10px] text-[13px] leading-[1.7]',
            })}
          >
            <Link
              href={href}
              className={pick(variant, {
                'base home doc product': '[transition:color_.2s] hover:text-white',
                article: 'hover:text-white',
              })}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
