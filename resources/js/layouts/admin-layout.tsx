import { Link, router, usePage } from '@inertiajs/react';
import {
    History,
    LayoutDashboard,
    LogOut,
    Shirt,
    ShoppingBag,
    Tags,
    Users,
} from 'lucide-react';
import type { ReactNode } from 'react';
import Avatar from '@/components/avatar';
import FlashMessage from '@/components/flash-message';
import { cn } from '@/lib/utils';

const links = [
    { label: 'Dashboard', href: '/', icon: LayoutDashboard },
    { label: 'Categories', href: '/categories', icon: Tags },
    { label: 'Products', href: '/products', icon: Shirt },
    { label: 'Orders', href: '/orders', icon: ShoppingBag },
    { label: 'Users', href: '/users', icon: Users },
    { label: 'Activity log', href: '/logs', icon: History },
];

export default function AdminLayout({
    title,
    action,
    children,
}: {
    title: string;
    action?: ReactNode;
    children: ReactNode;
}) {
    const { props, url } = usePage();
    const user = props.auth.user;

    function isActive(href: string) {
        return href === '/' ? url === '/' : url.startsWith(href);
    }

    return (
        <div className="flex min-h-screen bg-stone-100">
            <FlashMessage />
            <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-stone-950 text-stone-400 lg:flex">
                <div className="flex items-center gap-2.5 px-6 py-6">
                    <img src="/logo.svg" alt="" className="size-9" />
                    <span className="font-display text-xl text-white">
                        {props.name}
                    </span>
                    <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white uppercase">
                        Admin
                    </span>
                </div>
                <p className="px-6 pb-2 text-[11px] font-semibold tracking-widest text-stone-600 uppercase">
                    Menu
                </p>
                <nav className="flex flex-col gap-1 px-3">
                    {links.map(({ label, href, icon: Icon }) => (
                        <Link
                            key={href}
                            href={href}
                            prefetch
                            className={cn(
                                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition duration-200 hover:bg-white/5 hover:text-white',
                                isActive(href) && 'bg-white/10 text-white',
                            )}
                        >
                            <Icon
                                className={cn(
                                    'size-4.5',
                                    isActive(href) && 'text-brand-300',
                                )}
                            />
                            {label}
                        </Link>
                    ))}
                </nav>
                {user && (
                    <div className="mt-auto flex items-center gap-3 border-t border-white/10 px-4 py-4">
                        <Avatar
                            name={user.full_name}
                            className="size-9 bg-brand-600 text-white"
                        />
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-white">
                                {user.full_name}
                            </p>
                            <p className="truncate text-xs">{user.email}</p>
                        </div>
                        <button
                            type="button"
                            onClick={() => router.post('/logout')}
                            aria-label="Log out"
                            title="Log out"
                            className="flex size-9 items-center justify-center rounded-lg transition hover:bg-white/10 hover:text-white"
                        >
                            <LogOut className="size-4" />
                        </button>
                    </div>
                )}
            </aside>

            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/80 backdrop-blur-lg">
                    <nav className="flex items-center gap-1 overflow-x-auto border-b border-stone-200 bg-stone-950 px-3 py-2 lg:hidden">
                        {links.map(({ label, href, icon: Icon }) => (
                            <Link
                                key={href}
                                href={href}
                                aria-label={label}
                                title={label}
                                className={cn(
                                    'flex size-10 shrink-0 items-center justify-center rounded-xl text-stone-400 transition',
                                    isActive(href) && 'bg-white/10 text-white',
                                )}
                            >
                                <Icon className="size-5" />
                            </Link>
                        ))}
                        <button
                            type="button"
                            onClick={() => router.post('/logout')}
                            aria-label="Log out"
                            className="ml-auto flex size-10 shrink-0 items-center justify-center rounded-xl text-stone-400"
                        >
                            <LogOut className="size-5" />
                        </button>
                    </nav>
                    <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-8">
                        <h1 className="text-2xl font-semibold">{title}</h1>
                        {action}
                    </div>
                </header>
                <main className="flex-1 animate-fade-in p-4 sm:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
