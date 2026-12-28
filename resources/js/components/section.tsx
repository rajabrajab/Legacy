import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionProps = {
    id?: string;
    title: string;
    eyebrow?: string;
    action?: ReactNode;
    className?: string;
    children: ReactNode;
};

export default function Section({
    id,
    title,
    eyebrow,
    action,
    className,
    children,
}: SectionProps) {
    return (
        <section id={id} className={cn('reveal mb-20 scroll-mt-24', className)}>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                    {eyebrow && (
                        <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-brand-600 uppercase">
                            {eyebrow}
                        </p>
                    )}
                    <h2 className="text-3xl font-semibold md:text-4xl">
                        {title}
                    </h2>
                </div>
                {action}
            </div>
            {children}
        </section>
    );
}
