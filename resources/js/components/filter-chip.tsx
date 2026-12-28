import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type FilterChipProps = {
    href: string;
    active: boolean;
    children: ReactNode;
};

export default function FilterChip({
    href,
    active,
    children,
}: FilterChipProps) {
    return (
        <Link
            href={href}
            preserveScroll
            preserveState
            className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition',
                active
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'bg-white text-stone-600 ring-1 ring-stone-200 ring-inset hover:text-stone-900 hover:ring-stone-400',
            )}
        >
            {children}
        </Link>
    );
}
