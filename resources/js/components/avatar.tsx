import { cn, initials } from '@/lib/utils';

export default function Avatar({
    name,
    className,
}: {
    name: string;
    className?: string;
}) {
    return (
        <span
            className={cn(
                'flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700',
                className,
            )}
        >
            {initials(name)}
        </span>
    );
}
