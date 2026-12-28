import { Head, Link } from '@inertiajs/react';
import { ShoppingBag } from 'lucide-react';
import Avatar from '@/components/avatar';
import Badge from '@/components/badge';
import EmptyState from '@/components/empty-state';
import FilterChip from '@/components/filter-chip';
import Pagination from '@/components/pagination';
import Table from '@/components/table';
import AdminLayout from '@/layouts/admin-layout';
import { formatDate, formatPrice, label } from '@/lib/utils';
import type { Order, Paginated } from '@/types/models';

type OrdersProps = {
    orders: Paginated<Order>;
    status: string;
    statuses: string[];
};

export default function Orders({ orders, status, statuses }: OrdersProps) {
    return (
        <AdminLayout title="Orders">
            <Head title="Orders" />
            <div className="mb-6 flex flex-wrap gap-2">
                <FilterChip href="/orders" active={!status}>
                    All
                </FilterChip>
                {statuses.map((item) => (
                    <FilterChip
                        key={item}
                        href={`/orders?status=${item}`}
                        active={status === item}
                    >
                        {label(item)}
                    </FilterChip>
                ))}
            </div>

            {orders.data.length === 0 ? (
                <EmptyState
                    icon={ShoppingBag}
                    title="No orders here"
                    description="Orders with this status will show up here."
                />
            ) : (
                <Table
                    headers={[
                        'Order',
                        'Customer',
                        'Date',
                        'Status',
                        'Payment',
                        'Total',
                    ]}
                >
                    {orders.data.map((order) => (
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
                            <td>
                                {order.payment && (
                                    <Badge
                                        value={order.payment.payment_status}
                                    />
                                )}
                            </td>
                            <td className="font-medium tabular-nums">
                                {formatPrice(order.total_amount)}
                            </td>
                        </tr>
                    ))}
                </Table>
            )}
            <Pagination links={orders.meta.links} />
        </AdminLayout>
    );
}
