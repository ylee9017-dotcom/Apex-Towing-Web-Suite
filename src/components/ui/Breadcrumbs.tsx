import React from 'react';
import { Link } from '../../context/NavigationContext';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="py-3 text-xs text-slate-400">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="hover:text-amber-400 transition-colors">
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <React.Fragment key={idx}>
            <span className="text-neutral-600 select-none">/</span>
            <li>
              {item.href ? (
                <Link href={item.href} className="hover:text-amber-400 transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-slate-200 font-medium" aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          </React.Fragment>
        ))}
      </ol>
    </nav>
  );
}
