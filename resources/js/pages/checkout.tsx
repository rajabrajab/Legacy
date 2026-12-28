import { Head, useForm } from '@inertiajs/react';
import { Banknote, CircleCheck, CreditCard, MapPin } from 'lucide-react';
import type { FormEvent } from 'react';
import Alert from '@/components/alert';
import Button from '@/components/button';
import Card from '@/components/card';
import CheckoutSteps from '@/components/checkout-steps';
import { TextArea } from '@/components/form-fields';
import PageHeader from '@/components/page-header';
import ProductImage from '@/components/product-image';
import StoreLayout from '@/layouts/store-layout';
import { cn, formatPrice } from '@/lib/utils';
import type { CartItem } from '@/types/models';

type CheckoutProps = {
    items: CartItem[];
    total: string;
    address: string;
};

const methods = [
    {
        value: 'cash_on_delivery',
        label: 'Cash on delivery',
        description: 'Pay when your order arrives.',
        icon: Banknote,
    },
    {
        value: 'card',
        label: 'Card',
        description: 'Demo payment, no real charge.',
        icon: CreditCard,
    },
];

export default function Checkout({ items, total, address }: CheckoutProps) {
    const form = useForm({
        shipping_address: address,
        payment_method: 'cash_on_delivery',
    });
    const errors = form.errors as Record<string, string>;

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/checkout');
    }

    return (
        <StoreLayout>
            <Head title="Checkout" />
            <CheckoutSteps current={1} />
            <PageHeader
                title="Checkout"
                description="Almost there. Check your details and place your order."
            />
            <Alert message={errors.cart} />

            <form onSubmit={submit} className="grid gap-8 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    <Card title="Shipping address" icon={MapPin}>
                        <TextArea
                            id="shipping_address"
                            label="Where should we deliver your order?"
                            placeholder="Street, building, city"
                            value={form.data.shipping_address}
                            onChange={(e) =>
                                form.setData('shipping_address', e.target.value)
                            }
                            error={form.errors.shipping_address}
                            required
                        />
                    </Card>

                    <Card title="Payment method" icon={CreditCard}>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {methods.map(
                                ({ value, label, description, icon: Icon }) => {
                                    const checked =
                                        form.data.payment_method === value;

                                    return (
                                        <label
                                            key={value}
                                            className={cn(
                                                'relative flex cursor-pointer gap-4 rounded-2xl border p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-500',
                                                checked
                                                    ? 'border-brand-500 bg-brand-50/60'
                                                    : 'border-stone-200 hover:border-stone-400',
                                            )}
                                        >
                                            <input
                                                type="radio"
                                                name="payment_method"
                                                value={value}
                                                checked={checked}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'payment_method',
                                                        e.target.value,
                                                    )
                                                }
                                                className="sr-only"
                                            />
                                            <span
                                                className={cn(
                                                    'flex size-10 shrink-0 items-center justify-center rounded-full transition',
                                                    checked
                                                        ? 'bg-brand-600 text-white'
                                                        : 'bg-stone-100 text-stone-600',
                                                )}
                                            >
                                                <Icon className="size-5" />
                                            </span>
                                            <span>
                                                <span className="block font-medium">
                                                    {label}
                                                </span>
                                                <span className="mt-0.5 block text-sm text-stone-500">
                                                    {description}
                                                </span>
                                            </span>
                                            {checked && (
                                                <CircleCheck className="absolute top-4 right-4 size-5 animate-scale-in text-brand-600" />
                                            )}
                                        </label>
                                    );
                                },
                            )}
                        </div>
                    </Card>
                </div>

                <Card
                    title="Order summary"
                    className="h-fit lg:sticky lg:top-24"
                >
                    <ul className="space-y-4">
                        {items.map((item) => (
                            <li
                                key={item.id}
                                className="flex items-center gap-3"
                            >
                                <div className="relative shrink-0">
                                    <ProductImage
                                        url={
                                            item.variant.product.primary_image
                                                ?.image_url
                                        }
                                        alt={item.variant.product.name}
                                        className="h-16 w-14 rounded-xl"
                                    />
                                    <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-stone-900 text-[11px] font-semibold text-white">
                                        {item.quantity}
                                    </span>
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-medium">
                                        {item.variant.product.name}
                                    </p>
                                    <p className="text-xs text-stone-500">
                                        {item.variant.color} · Size{' '}
                                        {item.variant.size}
                                    </p>
                                </div>
                                <span className="text-sm font-medium tabular-nums">
                                    {formatPrice(
                                        Number(
                                            item.variant.product.base_price,
                                        ) * item.quantity,
                                    )}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <dl className="mt-6 space-y-3 border-t border-stone-200 pt-4 text-sm">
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
                    <Button
                        type="submit"
                        loading={form.processing}
                        className="mt-6 w-full py-3"
                    >
                        Place order
                    </Button>
                </Card>
            </form>
        </StoreLayout>
    );
}
