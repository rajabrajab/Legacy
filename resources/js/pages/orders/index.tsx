import { Head, Link } from '@inertiajs/react';
import { ArrowRight, ChevronRight, Package } from 'lucide-react';
import Animate from '@/components/animate';
import Badge from '@/components/badge';
import { ButtonLink } from '@/components/button';
import EmptyState from '@/components/empty-state';
import PageHeader from '@/components/page-header';
import Pagination from '@/components/pagination';
import StoreLayout from '@/layouts/store-layout';
import { formatDate, formatPrice } from '@/lib/utils';
import type { Order, Paginated } from '@/types/models';

export default function Orders({ orders }: { orders: Paginated<Order> }) {
    return (
        <StoreLayout>
            <Head title="My orders" />
            <PageHeader
                title="My orders"
                description="Track your orders and see what you bought."
            />

            {orders.data.length === 0 ? (
                <EmptyState
                    icon={Package}
                    title="No orders yet"
                    description="When you place an order, it will show up here so you can follow it."
                    action={
                        <ButtonLink href="/products">
                            Start shopping
                            <ArrowRight className="size-4" />
                        </ButtonLink>
                    }
                />
            ) : (
                <div className="space-y-3">
                    {orders.data.map((order, index) => (
                        <Animate key={order.id} delay={Math.min(index, 8) * 40}>
                            <Link
                                href={`/orders/${order.id}`}
                                prefetch
                                className="group flex items-center gap-4 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm transition hover:border-stone-300 hover:shadow-md"
                            >
                                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                                    <Package className="size-5" />
                                </span>
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-4">
                                        <p className="font-medium">
                                            Order #{order.id}
                                        </p>
                                        <p className="font-semibold tabular-nums">
                                            {formatPrice(order.total_amount)}
                                        </p>
                                    </div>
                                    <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                                        <p className="text-sm text-stone-500">
                                            {formatDate(order.order_date)}
                                        </p>
                                        <Badge value={order.order_status} />
                                    </div>
                                </div>
                                <ChevronRight className="size-5 shrink-0 text-stone-400 transition group-hover:translate-x-1" />
                            </Link>
                        </Animate>
                    ))}
                </div>
            )}
            <Pagination links={orders.meta.links} />
        </StoreLayout>
    );
}
