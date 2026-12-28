import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Plus,
    Shirt,
    ShoppingBag,
    Users,
    Wallet,
} from 'lucide-react';
import Animate from '@/components/animate';
import Avatar from '@/components/avatar';
import Badge from '@/components/badge';
import { ButtonLink } from '@/components/button';
import EmptyState from '@/components/empty-state';
import Table from '@/components/table';
import AdminLayout from '@/layouts/admin-layout';
import { cn, formatDate, formatPrice } from '@/lib/utils';
import type { Order } from '@/types/models';

type DashboardProps = {
    stats: {
        customers: number;
        products: number;
        orders: number;
        revenue: string;
    };
    recentOrders: Order[];
};

export default function Dashboard({ stats, recentOrders }: DashboardProps) {
    const { auth } = usePage().props;
    const cards = [
        {
            label: 'Revenue',
            value: formatPrice(stats.revenue),
            icon: Wallet,
            tint: 'bg-brand-50 text-brand-600',
        },
        {
            label: 'Orders',
            value: stats.orders,
            icon: ShoppingBag,
            tint: 'bg-sky-50 text-sky-600',
        },
        {
            label: 'Products',
            value: stats.products,
            icon: Shirt,
            tint: 'bg-amber-50 text-amber-600',
        },
        {
            label: 'Customers',
            value: stats.customers,
            icon: Users,
            tint: 'bg-emerald-50 text-emerald-600',
        },
    ];

    return (
        <AdminLayout
            title="Dashboard"
            action={
                <ButtonLink href="/products/create">
                    <Plus className="size-4" />
                    New product
                </ButtonLink>
            }
        >
            <Head title="Admin dashboard" />
            <p className="mb-6 text-stone-500">
                Welcome back, {auth.user?.full_name}. Here is what is happening
                in your store.
            </p>

            <div className="mb-10 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
                {cards.map(({ label, value, icon: Icon, tint }, index) => (
                    <Animate key={label} delay={index * 80}>
                        <div className="hover-lift rounded-2xl border border-stone-200/80 bg-white p-4 shadow-sm sm:p-6">
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-stone-500">
                                    {label}
                                </p>
                                <span
                                    className={cn(
                                        'flex size-10 items-center justify-center rounded-xl',
                                        tint,
                                    )}
                                >
                                    <Icon className="size-5" />
                                </span>
                            </div>
                            <p className="mt-3 text-2xl font-semibold tabular-nums sm:mt-4 sm:text-3xl">
                                {value}
                            </p>
                        </div>
                    </Animate>
                ))}
            </div>

            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold">Recent orders</h2>
                <Link
                    href="/orders"
                    className="group flex items-center gap-1.5 text-sm font-medium text-stone-600 transition hover:text-stone-900"
                >
                    View all
                    <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                </Link>
            </div>
            {recentOrders.length === 0 ? (
                <EmptyState
                    icon={ShoppingBag}
                    title="No orders yet"
                    description="New orders from your customers will show up here."
                />
            ) : (
                <Table
                    headers={['Order', 'Customer', 'Date', 'Status', 'Total']}
                >
                    {recentOrders.map((order) => (
                        <tr key={order.id}>
                            <td>
                                <Link
                                    href={`/orders/${order.id}`}
                                    className="font-medium text-brand-700 hover:underline"
                                >
                                    #{order.id}
                                </Link>
                            </td>
                            <td>
                                {order.user && (
                                    <div className="flex items-center gap-2.5 whitespace-nowrap">
                                        <Avatar name={order.user.full_name} />
                                        {order.user.full_name}
                                    </div>
                                )}
                            </td>
                            <td className="whitespace-nowrap text-stone-500">
                                {formatDate(order.order_date)}
                            </td>
                            <td>
                                <Badge value={order.order_status} />
                            </td>
                            <td className="font-medium tabular-nums">
                                {formatPrice(order.total_amount)}
                            </td>
                        </tr>
                    ))}
                </Table>
            )}
        </AdminLayout>
    );
}
