import { cn, colorHex } from '@/lib/utils';

export default function ColorSwatch({
    color,
    className,
}: {
    color: string;
    className?: string;
}) {
    return (
        <span
            title={color}
            className={cn(
                'inline-block size-3.5 shrink-0 rounded-full ring-1 ring-black/15 ring-inset',
                className,
            )}
            style={{ backgroundColor: colorHex(color) }}
        />
    );
}
