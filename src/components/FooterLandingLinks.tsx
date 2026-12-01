"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Client component ONLY so it can read the current pathname and avoid rendering
// a link from a page to itself.
//
// It receives plain {label, href} data as props and MUST NOT import the landing
// page registry. The footer renders in the root layout, so a registry import
// here would push every page's long-form copy and FAQs into the JS bundle of
// every page on the site.

export interface FooterNavGroup {
  title: string;
  links: Array<{ label: string; href: string }>;
}

export function FooterLandingLinks({ groups }: { groups: FooterNavGroup[] }) {
  const pathname = usePathname();

  return (
    <>
      {groups.map((group) => (
        <nav aria-label={`Footer ${group.title.toLowerCase()}`} key={group.title}>
          <h2 className="footer-title">{group.title}</h2>
          <ul className="footer-links">
            {group.links.map((link) => (
              <li key={link.href}>
                {pathname === link.href ? (
                  // The page you are already on is shown as plain text.
                  // Self-links are dead weight in the link graph and read as
                  // a mistake to anyone who clicks one.
                  <span aria-current="page">{link.label}</span>
                ) : (
                  <Link href={link.href}>{link.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </>
  );
}
