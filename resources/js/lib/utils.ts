import type { ClassValue } from 'clsx';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const swatches: Record<string, string> = {
    black: '#232323',
    white: '#fbfaf7',
    navy: '#1f2b47',
    denim: '#46648c',
    sand: '#d9c4a5',
    olive: '#616d3d',
    terracotta: '#c0693f',
    sage: '#9fb092',
    cream: '#f1e8d4',
    burgundy: '#6f2232',
    sky: '#92badf',
    'heather gray': '#a3a8b0',
    mustard: '#d6a21b',
    coral: '#f08070',
};

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatPrice(value: string | number) {
    return `$${Number(value).toFixed(2)}`;
}

export function formatDate(value: string) {
    return new Date(value).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
}

export function label(value: string) {
    const text = value.replaceAll('_', ' ');

    return text.charAt(0).toUpperCase() + text.slice(1);
}

export function colorHex(name: string) {
    const key = name.toLowerCase();

    return swatches[key] ?? key.replaceAll(' ', '');
}

export function unique<T>(items: T[]) {
    return [...new Set(items)];
}

export function initials(name: string) {
    return name
        .split(' ')
        .map((part) => part.charAt(0))
        .join('')
        .slice(0, 2)
        .toUpperCase();
}
