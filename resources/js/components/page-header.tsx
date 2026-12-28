import type { ReactNode } from 'react';

type PageHeaderProps = {
    title: string;
    description?: string;
    children?: ReactNode;
};

export default function PageHeader({
    title,
    description,
    children,
}: PageHeaderProps) {
    return (
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
                <h1 className="text-3xl font-semibold md:text-4xl">{title}</h1>
                {description && (
                    <p className="mt-2 text-stone-500">{description}</p>
                )}
            </div>
            {children}
        </div>
    );
}
