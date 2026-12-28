import { usePage } from '@inertiajs/react';
import { Check } from 'lucide-react';
import type { ReactNode } from 'react';

const benefits = [
    'Free delivery on every order',
    'Pay cash when your order arrives',
    'Track every order from your account',
];

type AuthCardProps = {
    title: string;
    description: string;
    footer: ReactNode;
    children: ReactNode;
};

export default function AuthCard({
    title,
    description,
    footer,
    children,
}: AuthCardProps) {
    const { name } = usePage().props;

    return (
        <div className="mx-auto grid max-w-5xl animate-scale-in overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 shadow-stone-300/40 ring-stone-200/70 md:grid-cols-2">
            <div className="relative hidden flex-col justify-between overflow-hidden bg-stone-900 p-10 text-white md:flex">
                <div className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-brand-500/40 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-28 -left-20 size-72 rounded-full bg-brand-300/20 blur-3xl" />
                <img src="/logo.svg" alt="" className="relative size-12" />
                <div className="relative">
                    <h2 className="text-4xl leading-tight font-semibold">
                        Clothes that tell{' '}
                        <span className="text-brand-300 italic">your</span>{' '}
                        story.
                    </h2>
                    <ul className="mt-8 space-y-3 text-sm text-stone-300">
                        {benefits.map((benefit) => (
                            <li
                                key={benefit}
                                className="flex items-center gap-3"
                            >
                                <span className="flex size-6 items-center justify-center rounded-full bg-white/10 text-brand-300">
                                    <Check className="size-3.5" />
                                </span>
                                {benefit}
                            </li>
                        ))}
                    </ul>
                </div>
                <p className="relative text-xs text-stone-500">
                    © {new Date().getFullYear()} {name}
                </p>
            </div>
            <div className="p-8 sm:p-12">
                <h1 className="text-3xl font-semibold">{title}</h1>
                <p className="mt-2 text-stone-500">{description}</p>
                <div className="mt-8">{children}</div>
                <p className="mt-6 text-center text-sm text-stone-600">
                    {footer}
                </p>
            </div>
        </div>
    );
}
