import { Link, router, usePage } from '@inertiajs/react';
import {
    Banknote,
    LogOut,
    Menu,
    PackageCheck,
    Search,
    ShoppingBag,
    Truck,
    X,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { ButtonLink } from '@/components/button';
import FlashMessage from '@/components/flash-message';
import Logo from '@/components/logo';
import { cn } from '@/lib/utils';

const iconButton =
    'relative flex size-10 items-center justify-center rounded-full text-stone-600 transition hover:bg-stone-100 hover:text-stone-900';

const perks = [
    {
        icon: Truck,
        title: 'Free delivery',
        text: 'On every order, no minimum.',
    },
    {
        icon: Banknote,
        title: 'Cash on delivery',
        text: 'Pay when your order arrives.',
    },
    {
        icon: PackageCheck,
        title: 'Order tracking',
        text: 'Follow every order from your account.',
    },
];

function NavLink({ href, children }: { href: string; children: ReactNode }) {
    const { url } = usePage();
    const active = href === '/' ? url === '/' : url.startsWith(href);

    return (
        <Link
            href={href}
            prefetch
            className={cn(
                'relative py-1 transition hover:text-stone-900',
                active ? 'text-stone-900' : 'text-stone-500',
                active &&
                    'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand-500',
            )}
        >
            {children}
        </Link>
    );
}

export default function StoreLayout({ children }: { children: ReactNode }) {
    const { name, auth, cartCount } = usePage().props;
    const [menuOpen, setMenuOpen] = useState(false);
    const links = [
        { href: '/', label: 'Home' },
        { href: '/products', label: 'Shop' },
        ...(auth.user ? [{ href: '/orders', label: 'My orders' }] : []),
    ];

    return (
        <div className="flex min-h-screen flex-col">
            <FlashMessage />
            <div className="flex items-center justify-center gap-2 bg-stone-900 px-4 py-2.5 text-xs tracking-wide text-stone-300">
                <Truck className="size-3.5 text-brand-300" />
                Free delivery on every order · Pay cash on delivery
            </div>

            <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-white/80 backdrop-blur-lg">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4">
                    <Logo />
                    <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
                        {links.map((link) => (
                            <NavLink key={link.href} href={link.href}>
                                {link.label}
                            </NavLink>
                        ))}
                    </nav>
                    <div className="flex items-center gap-1">
                        <Link
                            href="/products"
                            aria-label="Search products"
                            className={iconButton}
                        >
                            <Search className="size-5" />
                        </Link>
                        <Link
                            href="/cart"
                            aria-label={`Cart, ${cartCount} items`}
                            className={iconButton}
                        >
                            <ShoppingBag className="size-5" />
                            {cartCount > 0 && (
                                <span
                                    key={cartCount}
                                    className="absolute -top-0.5 -right-0.5 flex size-5 animate-scale-in items-center justify-center rounded-full bg-brand-600 text-[11px] font-semibold text-white ring-2 ring-white"
                                >
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                        {auth.user ? (
                            <button
                                type="button"
                                onClick={() => router.post('/logout')}
                                aria-label="Log out"
                                title="Log out"
                                className={cn(iconButton, 'hidden md:flex')}
                            >
                                <LogOut className="size-5" />
                            </button>
                        ) : (
                            <div className="ml-2 hidden items-center gap-1 md:flex">
                                <Link
                                    href="/login"
                                    className="px-3 py-2 text-sm font-medium text-stone-600 transition hover:text-stone-900"
                                >
                                    Log in
                                </Link>
                                <ButtonLink href="/register">
                                    Register
                                </ButtonLink>
                            </div>
                        )}
                        <button
                            type="button"
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Menu"
                            aria-expanded={menuOpen}
                            className={cn(iconButton, 'md:hidden')}
                        >
                            {menuOpen ? (
                                <X className="size-5" />
                            ) : (
                                <Menu className="size-5" />
                            )}
                        </button>
                    </div>
                </div>

                {menuOpen && (
                    <nav className="animate-fade-in border-t border-stone-200 px-4 py-3 md:hidden">
                        {links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className="block rounded-xl px-3 py-3 font-medium text-stone-700 hover:bg-stone-100"
                            >
                                {link.label}
                            </Link>
                        ))}
                        {auth.user ? (
                            <button
                                type="button"
                                onClick={() => router.post('/logout')}
                                className="block w-full rounded-xl px-3 py-3 text-left font-medium text-stone-700 hover:bg-stone-100"
                            >
                                Log out
                            </button>
                        ) : (
                            <div className="mt-2 grid grid-cols-2 gap-2">
                                <ButtonLink href="/login" variant="secondary">
                                    Log in
                                </ButtonLink>
                                <ButtonLink href="/register">
                                    Register
                                </ButtonLink>
                            </div>
                        )}
                    </nav>
                )}
            </header>

            <main className="mx-auto w-full max-w-6xl flex-1 animate-fade-in px-4 py-10">
                {children}
            </main>

            <footer className="mt-20 bg-stone-900 text-stone-400">
                <div className="mx-auto grid max-w-6xl gap-6 border-b border-white/10 px-4 py-10 sm:grid-cols-3">
                    {perks.map(({ icon: Icon, title, text }) => (
                        <div key={title} className="flex items-center gap-4">
                            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/5 text-brand-300">
                                <Icon className="size-5" />
                            </span>
                            <div>
                                <p className="font-medium text-white">
                                    {title}
                                </p>
                                <p className="text-sm">{text}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 md:grid-cols-4">
                    <div className="md:col-span-2">
                        <Logo className="text-white" />
                        <p className="mt-4 max-w-xs text-sm leading-relaxed">
                            Simple, comfortable clothes made to last. Designed
                            for every day and every story.
                        </p>
                    </div>
                    <div className="text-sm">
                        <p className="mb-4 font-medium text-white">Shop</p>
                        <Link
                            href="/products"
                            className="block py-1.5 transition hover:text-white"
                        >
                            All products
                        </Link>
                        <Link
                            href="/cart"
                            className="block py-1.5 transition hover:text-white"
                        >
                            Cart
                        </Link>
                    </div>
                    <div className="text-sm">
                        <p className="mb-4 font-medium text-white">Account</p>
                        {auth.user ? (
                            <Link
                                href="/orders"
                                className="block py-1.5 transition hover:text-white"
                            >
                                My orders
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="block py-1.5 transition hover:text-white"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href="/register"
                                    className="block py-1.5 transition hover:text-white"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
                <div className="border-t border-white/10 py-6 text-center text-xs">
                    © {new Date().getFullYear()} {name}. All rights reserved.
                </div>
            </footer>
        </div>
    );
}
