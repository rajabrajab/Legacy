import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const animations = {
    'fade-in': 'animate-fade-in',
    'fade-up': 'animate-fade-up',
    'scale-in': 'animate-scale-in',
    'slide-in-right': 'animate-slide-in-right',
    reveal: 'reveal',
};

type AnimateProps = {
    type?: keyof typeof animations;
    delay?: number;
    className?: string;
    children: ReactNode;
};

export default function Animate({
    type = 'fade-up',
    delay = 0,
    className,
    children,
}: AnimateProps) {
    return (
        <div
            className={cn(animations[type], className)}
            style={delay ? { animationDelay: `${delay}ms` } : undefined}
        >
            {children}
        </div>
    );
}
