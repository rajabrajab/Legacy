import { Link, usePage } from '@inertiajs/react';
import { cn } from '@/lib/utils';

export default function Logo({ className }: { className?: string }) {
    const { name } = usePage().props;

    return (
        <Link href="/" className={cn('flex items-center gap-2', className)}>
            <img src="/logo.svg" alt="" className="h-8 w-8" />
            <span className="font-display text-xl font-semibold tracking-tight">
                {name}
            </span>
        </Link>
    );
}
