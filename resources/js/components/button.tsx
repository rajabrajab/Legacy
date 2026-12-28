import { Link } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import type { ButtonHTMLAttributes, ComponentProps } from 'react';
import { useSyncExternalStore } from 'react';
import { cn } from '@/lib/utils';

const subscribe = () => () => {};

function usePageReady() {
    return useSyncExternalStore(
        subscribe,
        () => true,
        () => false,
    );
}

const variants = {
    primary: 'bg-stone-900 text-white shadow-sm hover:bg-brand-700',
    secondary:
        'border border-stone-300 bg-white text-stone-900 hover:border-stone-900',
    light: 'bg-white text-stone-900 shadow-sm hover:bg-brand-100',
    ghost: 'text-stone-500 hover:bg-stone-100 hover:text-stone-900',
    danger: 'bg-red-600 text-white hover:bg-red-500',
};

type Variant = keyof typeof variants;

const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition duration-200 active:scale-95 disabled:pointer-events-none disabled:opacity-50';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
    loading?: boolean;
};

export default function Button({
    variant = 'primary',
    className,
    type = 'button',
    disabled,
    loading = false,
    children,
    ...props
}: ButtonProps) {
    const ready = usePageReady();

    return (
        <button
            type={type}
            disabled={disabled || loading || (type === 'submit' && !ready)}
            className={cn(base, variants[variant], className)}
            {...props}
        >
            {loading && <LoaderCircle className="size-4 animate-spin" />}
            {children}
        </button>
    );
}

export function ButtonLink({
    variant = 'primary',
    className,
    ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
    return (
        <Link className={cn(base, variants[variant], className)} {...props} />
    );
}
