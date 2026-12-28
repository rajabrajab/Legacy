import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowRight, ShieldCheck, ShoppingBag, Trash2 } from 'lucide-react';
import Alert from '@/components/alert';
import Animate from '@/components/animate';
import { ButtonLink } from '@/components/button';
import Card from '@/components/card';
import CheckoutSteps from '@/components/checkout-steps';
import ColorSwatch from '@/components/color-swatch';
import EmptyState from '@/components/empty-state';
import PageHeader from '@/components/page-header';
import ProductImage from '@/components/product-image';
import QuantityStepper from '@/components/quantity-stepper';
import StoreLayout from '@/layouts/store-layout';
import { formatPrice } from '@/lib/utils';
import type { CartItem } from '@/types/models';

type CartProps = {
    items: CartItem[];
    total: string;
};

export default function Cart({ items, total }: CartProps) {
    const { errors } = usePage().props as { errors: Record<string, string> };
    const count = items.reduce((sum, item) => sum + item.quantity, 0);

    function updateQuantity(item: CartItem, quantity: number) {
        router.put(`/cart/${item.id}`, { quantity }, { preserveScroll: true });
    }

    function remove(item: CartItem) {
        router.delete(`/cart/${item.id}`, { preserveScroll: true });
    }

    return (
        <StoreLayout>
            <Head title="Cart" />
            <CheckoutSteps current={0} />
            <PageHeader
                title="Your cart"
                description={
                    items.length > 0
                        ? `${count} ${count === 1 ? 'item' : 'items'} ready for checkout`
                        : undefined
                }
            />
            <Alert message={errors.quantity ?? errors.cart} />

            {items.length === 0 ? (
                <EmptyState
                    icon={ShoppingBag}
                    title="Your cart is empty"
                    description="Looks like you haven't added anything yet. Find something you love in the shop."
                    action={
                        <ButtonLink href="/products">
                            Start shopping
                            <ArrowRight className="size-4" />
                        </ButtonLink>
                    }
                />
            ) : (
                <div className="grid gap-8 lg:grid-cols-3">
                    <div className="space-y-4 lg:col-span-2">
                        {items.map((item, index) => (
                            <Animate
                                key={item.id}
                                delay={Math.min(index, 8) * 40}
                            >
                                <div className="flex gap-4 rounded-3xl border border-stone-200/80 bg-white p-4 shadow-sm sm:gap-6">
                                    <Link
                                        href={`/products/${item.variant.product.id}`}
                                        className="shrink-0 overflow-hidden rounded-2xl"
                                    >
                                        <ProductImage
                                            url={
                                                item.variant.product
                                                    .primary_image?.image_url
                                            }
                                            alt={item.variant.product.name}
                                            className="h-28 w-24 sm:h-32 sm:w-28"
                                        />
                                    </Link>
                                    <div className="flex min-w-0 flex-1 flex-col">
                                        <div className="flex justify-between gap-4">
                                            <div className="min-w-0">
                                                <Link
                                                    href={`/products/${item.variant.product.id}`}
                                                    className="font-medium transition hover:text-brand-700"
                                                >
                                                    {item.variant.product.name}
                                                </Link>
                                                <p className="mt-1 flex items-center gap-2 text-sm text-stone-500">
                                                    <ColorSwatch
                                                        color={
                                                            item.variant.color
                                                        }
                                                    />
                                                    {item.variant.color} · Size{' '}
                                                    {item.variant.size}
                                                </p>
                                                <p className="mt-1 text-sm text-stone-500 tabular-nums">
                                                    {formatPrice(
                                                        item.variant.product
                                                            .base_price,
                                                    )}{' '}
                                                    each
                                                </p>
                                            </div>
                                            <p className="font-semibold tabular-nums">
                                                {formatPrice(
                                                    Number(
                                                        item.variant.product
                                                            .base_price,
                                                    ) * item.quantity,
                                                )}
                                            </p>
                                        </div>
                                        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                                            <QuantityStepper
                                                value={item.quantity}
                                                onChange={(quantity) =>
                                                    updateQuantity(
                                                        item,
                                                        quantity,
                                                    )
                                                }
                                                max={
                                                    item.variant.stock_quantity
                                                }
                                            />
                                            <button
                                                type="button"
                                                onClick={() => remove(item)}
                                                className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-stone-500 transition hover:bg-red-50 hover:text-red-600"
                                            >
                                                <Trash2 className="size-4" />
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </Animate>
                        ))}
                    </div>

                    <Card
                        title="Order summary"
                        className="h-fit lg:sticky lg:top-24"
                    >
                        <dl className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <dt className="text-stone-500">Subtotal</dt>
                                <dd className="tabular-nums">
                                    {formatPrice(total)}
                                </dd>
                            </div>
                            <div className="flex justify-between">
                                <dt className="text-stone-500">Delivery</dt>
                                <dd className="font-medium text-emerald-700">
                                    Free
                                </dd>
                            </div>
                            <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-semibold">
                                <dt>Total</dt>
                                <dd className="tabular-nums">
                                    {formatPrice(total)}
                                </dd>
                            </div>
                        </dl>
                        <ButtonLink
                            href="/checkout"
                            className="mt-6 w-full py-3"
                        >
                            Go to checkout
                            <ArrowRight className="size-4" />
                        </ButtonLink>
                        <Link
                            href="/products"
                            className="mt-4 block text-center text-sm text-stone-500 transition hover:text-stone-900"
                        >
                            Continue shopping
                        </Link>
                        <p className="mt-6 flex items-center justify-center gap-2 border-t border-stone-100 pt-5 text-xs text-stone-500">
                            <ShieldCheck className="size-4 text-emerald-600" />
                            Pay by card or cash on delivery
                        </p>
                    </Card>
                </div>
            )}
        </StoreLayout>
    );
}
