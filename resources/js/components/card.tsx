import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type CardProps = {
    title?: string;
    icon?: LucideIcon;
    className?: string;
    children: ReactNode;
};

export default function Card({
    title,
    icon: Icon,
    className,
    children,
}: CardProps) {
    return (
        <div
            className={cn(
                'animate-scale-in rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm',
                className,
            )}
        >
            {title && (
                <div className="mb-5 flex items-center gap-3">
                    {Icon && (
                        <span className="flex size-9 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                            <Icon className="size-4" />
                        </span>
                    )}
                    <h2 className="text-xl font-semibold text-stone-900">
                        {title}
                    </h2>
                </div>
            )}
            {children}
        </div>
    );
}
