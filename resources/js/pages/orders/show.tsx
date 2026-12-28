import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import OrderDetails from '@/components/order-details';
import PageHeader from '@/components/page-header';
import StoreLayout from '@/layouts/store-layout';
import { formatDate } from '@/lib/utils';
import type { Order } from '@/types/models';

export default function OrderShow({ order }: { order: Order }) {
    return (
        <StoreLayout>
            <Head title={`Order #${order.id}`} />
            <Link
                href="/orders"
                className="mb-4 inline-flex items-center gap-1.5 text-sm text-stone-500 transition hover:text-stone-900"
            >
                <ArrowLeft className="size-4" />
                My orders
            </Link>
            <PageHeader
                title={`Order #${order.id}`}
                description={`Placed on ${formatDate(order.order_date)}`}
            />
            <OrderDetails order={order} />
        </StoreLayout>
    );
}
