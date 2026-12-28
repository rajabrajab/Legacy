import { cn, label } from '@/lib/utils';

const green = 'bg-emerald-50 text-emerald-700 ring-emerald-600/20';
const red = 'bg-red-50 text-red-700 ring-red-600/20';
const blue = 'bg-sky-50 text-sky-700 ring-sky-600/20';

const colors: Record<string, string> = {
    pending: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    processing: blue,
    shipped: 'bg-indigo-50 text-indigo-700 ring-indigo-600/20',
    delivered: green,
    paid: green,
    active: green,
    create: green,
    update: blue,
    admin: 'bg-brand-50 text-brand-700 ring-brand-600/20',
    cancelled: red,
    failed: red,
    inactive: red,
    delete: red,
};

export default function Badge({ value }: { value: string }) {
    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ring-inset',
                colors[value] ??
                    'bg-stone-100 text-stone-700 ring-stone-500/20',
            )}
        >
            <span className="size-1.5 rounded-full bg-current" />
            {label(value)}
        </span>
    );
}
