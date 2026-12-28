import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Mail, Phone, RefreshCw, User } from 'lucide-react';
import type { FormEvent } from 'react';
import Avatar from '@/components/avatar';
import Button from '@/components/button';
import Card from '@/components/card';
import { SelectInput } from '@/components/form-fields';
import OrderDetails from '@/components/order-details';
import AdminLayout from '@/layouts/admin-layout';
import { label } from '@/lib/utils';
import type { Order } from '@/types/models';

export default function OrderShow({
    order,
    statuses,
}: {
    order: Order;
    statuses: string[];
}) {
    const form = useForm({ order_status: order.order_status });

    function submit(event: FormEvent) {
        event.preventDefault();
        form.put(`/orders/${order.id}`, { preserveScroll: true });
    }

    return (
        <AdminLayout
            title={`Order #${order.id}`}
            action={
                <Link
                    href="/orders"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 transition hover:text-stone-900"
                >
                    <ArrowLeft className="size-4" />
                    All orders
                </Link>
            }
        >
            <Head title={`Order #${order.id}`} />
            <div className="mb-6 grid gap-6 md:grid-cols-2">
                <Card title="Customer" icon={User}>
                    {order.user && (
                        <div className="flex items-center gap-4">
                            <Avatar
                                name={order.user.full_name}
                                className="size-12 text-sm"
                            />
                            <div className="space-y-1 text-sm">
                                <p className="text-base font-medium">
                                    {order.user.full_name}
                                </p>
                                {order.user.email && (
                                    <p className="flex items-center gap-2 text-stone-500">
                                        <Mail className="size-3.5" />
                                        {order.user.email}
                                    </p>
                                )}
                                {order.user.phone && (
                                    <p className="flex items-center gap-2 text-stone-500">
                                        <Phone className="size-3.5" />
                                        {order.user.phone}
                                    </p>
                                )}
                            </div>
                        </div>
                    )}
                </Card>
                <Card title="Update status" icon={RefreshCw}>
                    <form onSubmit={submit} className="flex items-end gap-2">
                        <div className="flex-1">
                            <SelectInput
                                id="order_status"
                                label="Status"
                                value={form.data.order_status}
                                onChange={(e) =>
                                    form.setData('order_status', e.target.value)
                                }
                                error={form.errors.order_status}
                            >
                                {statuses.map((status) => (
                                    <option key={status} value={status}>
                                        {label(status)}
                                    </option>
                                ))}
                            </SelectInput>
                        </div>
                        <Button
                            type="submit"
                            loading={form.processing}
                            disabled={order.order_status === 'cancelled'}
                        >
                            Update
                        </Button>
                    </form>
                </Card>
            </div>
            <OrderDetails order={order} />
        </AdminLayout>
    );
}
