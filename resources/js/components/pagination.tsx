import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { PageLink } from '@/types/models';

function content(label: string) {
    if (label.includes('Previous')) {
        return <ChevronLeft className="size-4" />;
    }

    if (label.includes('Next')) {
        return <ChevronRight className="size-4" />;
    }

    return label;
}

function ariaLabel(label: string) {
    if (label.includes('Previous')) {
        return 'Previous page';
    }

    return label.includes('Next') ? 'Next page' : `Page ${label}`;
}

export default function Pagination({ links }: { links: PageLink[] }) {
    if (links.length <= 3) {
        return null;
    }

    return (
        <nav
            aria-label="Pagination"
            className="mt-10 flex flex-wrap items-center justify-center gap-1.5"
        >
            {links.map((link, index) => {
                const className = cn(
                    'flex size-10 items-center justify-center rounded-full text-sm font-medium transition',
                    link.active
                        ? 'bg-stone-900 text-white'
                        : 'bg-white text-stone-600 ring-1 ring-stone-200 ring-inset hover:text-stone-900 hover:ring-stone-400',
                );

                return link.url ? (
                    <Link
                        key={index}
                        href={link.url}
                        preserveScroll
                        aria-label={ariaLabel(link.label)}
                        aria-current={link.active ? 'page' : undefined}
                        className={className}
                    >
                        {content(link.label)}
                    </Link>
                ) : (
                    <span key={index} className={cn(className, 'opacity-40')}>
                        {content(link.label)}
                    </span>
                );
            })}
        </nav>
    );
}
