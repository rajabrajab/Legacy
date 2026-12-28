import { cn } from '@/lib/utils';

export default function ProductImage({
    url,
    alt,
    className,
}: {
    url?: string | null;
    alt: string;
    className?: string;
}) {
    if (!url) {
        return (
            <div
                className={cn(
                    'flex items-center justify-center bg-linear-to-br from-stone-100 to-stone-200',
                    className,
                )}
            >
                <img src="/logo.svg" alt="" className="size-1/4 opacity-20" />
            </div>
        );
    }

    return (
        <img
            src={url}
            alt={alt}
            className={cn('object-cover', className)}
            loading="lazy"
            decoding="async"
        />
    );
}
