import { CreditCard, MapPin, ShoppingBag } from 'lucide-react';
import Badge from '@/components/badge';
import Card from '@/components/card';
import ColorSwatch from '@/components/color-swatch';
import OrderProgress from '@/components/order-progress';
import ProductImage from '@/components/product-image';
import { formatDate, formatPrice, label } from '@/lib/utils';
import type { Order } from '@/types/models';

export default function OrderDetails({ order }: { order: Order }) {
    return (
        <div className="space-y-6">
            <OrderProgress status={order.order_status} />

            <div className="grid gap-6 md:grid-cols-2">
                <Card title="Delivery" icon={MapPin}>
                    <dl className="space-y-3 text-sm">
                        <div className="flex justify-between">
                            <dt className="text-stone-500">Ordered on</dt>
                            <dd>{formatDate(order.order_date)}</dd>
                        </div>
                        <div className="flex justify-between">
                            <dt className="text-stone-500">Status</dt>
                            <dd>
                                <Badge value={order.order_status} />
                            </dd>
                        </div>
                        <div>
                            <dt className="text-stone-500">Shipping address</dt>
                            <dd className="mt-1 whitespace-pre-line">
                                {order.shipping_address}
                            </dd>
                        </div>
                    </dl>
                </Card>
                {order.payment && (
                    <Card title="Payment" icon={CreditCard}>
                        <dl className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <dt className="text-stone-500">Method</dt>
                                <dd>{label(order.payment.payment_method)}</dd>
                            </div>
                            <div className="flex justify-between">
                                <dt className="text-stone-500">Status</dt>
                                <dd>
                                    <Badge
                                        value={order.payment.payment_status}
                                    />
                                </dd>
                            </div>
                            {order.payment.transaction_id && (
                                <div className="flex justify-between">
                                    <dt className="text-stone-500">
                                        Transaction
                                    </dt>
                                    <dd className="font-mono text-xs">
                                        {order.payment.transaction_id}
                                    </dd>
                                </div>
                            )}
                        </dl>
                    </Card>
                )}
            </div>

            <Card title="Items" icon={ShoppingBag}>
                <ul className="divide-y divide-stone-100">
                    {order.items?.map((item) => (
                        <li
                            key={item.id}
                            className="flex items-center gap-4 py-4 first:pt-0"
                        >
                            <ProductImage
                                url={
                                    item.variant.product.primary_image
                                        ?.image_url
                                }
                                alt=""
                                className="h-16 w-14 shrink-0 rounded-xl"
                            />
                            <div className="min-w-0 flex-1">
                                <p className="font-medium">
                                    {item.variant.product.name}
                                </p>
                                <p className="mt-0.5 flex items-center gap-1.5 text-sm text-stone-500">
                                    <ColorSwatch
                                        color={item.variant.color}
                                        className="size-3"
                                    />
                                    {item.variant.color} · Size{' '}
                                    {item.variant.size}
                                </p>
                                <p className="mt-0.5 text-sm text-stone-500 tabular-nums">
                                    {item.quantity} ×{' '}
                                    {formatPrice(item.unit_price)}
                                </p>
                            </div>
                            <p className="font-semibold tabular-nums">
                                {formatPrice(
                                    Number(item.unit_price) * item.quantity,
                                )}
                            </p>
                        </li>
                    ))}
                </ul>
                <div className="mt-2 flex justify-between border-t border-stone-200 pt-4 text-base font-semibold">
                    <span>Total</span>
                    <span className="tabular-nums">
                        {formatPrice(order.total_amount)}
                    </span>
                </div>
            </Card>
        </div>
    );
}
