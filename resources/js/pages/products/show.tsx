import { Head, Link, useForm, usePage } from '@inertiajs/react';
import {
    Banknote,
    ChevronRight,
    PackageCheck,
    ShoppingBag,
    Truck,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import Alert from '@/components/alert';
import Animate from '@/components/animate';
import Button, { ButtonLink } from '@/components/button';
import ProductGrid from '@/components/product-grid';
import ProductImage from '@/components/product-image';
import QuantityStepper from '@/components/quantity-stepper';
import Section from '@/components/section';
import StoreLayout from '@/layouts/store-layout';
import { cn, colorHex, formatPrice, unique } from '@/lib/utils';
import type { Product } from '@/types/models';

const perks = [
    { icon: Truck, text: 'Free delivery on every order' },
    { icon: Banknote, text: 'Pay cash when your order arrives' },
    { icon: PackageCheck, text: 'Track your order from your account' },
];

type ProductShowProps = {
    product: Product;
    related: Product[];
};

export default function ProductShow({ product, related }: ProductShowProps) {
    const { auth } = usePage().props;
    const images = product.images ?? [];
    const variants = product.variants ?? [];
    const colors = unique(variants.map((variant) => variant.color));
    const sizes = unique(variants.map((variant) => variant.size));
    const [activeImage, setActiveImage] = useState(images[0]?.image_url);
    const [color, setColor] = useState(colors[0] ?? '');
    const [size, setSize] = useState('');
    const form = useForm({ variant_id: '', quantity: 1 });
    const selected = variants.find(
        (variant) => String(variant.id) === form.data.variant_id,
    );
    const lowStock = selected !== undefined && selected.stock_quantity <= 5;

    function stockFor(sizeName: string) {
        return (
            variants.find(
                (variant) =>
                    variant.color === color && variant.size === sizeName,
            )?.stock_quantity ?? 0
        );
    }

    function choose(nextColor: string, nextSize: string) {
        const variant = variants.find(
            (item) =>
                item.color === nextColor &&
                item.size === nextSize &&
                item.stock_quantity > 0,
        );

        setColor(nextColor);
        setSize(variant ? nextSize : '');
        form.setData({
            variant_id: variant ? String(variant.id) : '',
            quantity: 1,
        });
    }

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/cart', { preserveScroll: true });
    }

    return (
        <StoreLayout>
            <Head title={product.name} />

            <nav
                aria-label="Breadcrumb"
                className="mb-8 flex flex-wrap items-center gap-1.5 text-sm text-stone-500"
            >
                <Link href="/" className="transition hover:text-stone-900">
                    Home
                </Link>
                <ChevronRight className="size-3.5" />
                <Link
                    href="/products"
                    className="transition hover:text-stone-900"
                >
                    Shop
                </Link>
                {product.category && (
                    <>
                        <ChevronRight className="size-3.5" />
                        <Link
                            href={`/products?category=${product.category.id}`}
                            className="transition hover:text-stone-900"
                        >
                            {product.category.name}
                        </Link>
                    </>
                )}
                <ChevronRight className="size-3.5" />
                <span className="text-stone-900">{product.name}</span>
            </nav>

            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                <Animate type="fade-in">
                    <div className="overflow-hidden rounded-3xl bg-stone-100 ring-1 ring-black/5">
                        <ProductImage
                            key={activeImage}
                            url={activeImage}
                            alt={product.name}
                            className="aspect-[4/5] w-full animate-fade-in"
                        />
                    </div>
                    {images.length > 1 && (
                        <div className="mt-4 grid grid-cols-4 gap-3">
                            {images.map((image, index) => (
                                <button
                                    key={image.id}
                                    type="button"
                                    onClick={() =>
                                        setActiveImage(image.image_url)
                                    }
                                    aria-label={`Show image ${index + 1}`}
                                    className={cn(
                                        'overflow-hidden rounded-2xl ring-2 transition',
                                        activeImage === image.image_url
                                            ? 'ring-stone-900'
                                            : 'ring-transparent hover:ring-stone-300',
                                    )}
                                >
                                    <ProductImage
                                        url={image.image_url}
                                        alt=""
                                        className="aspect-[4/5] w-full"
                                    />
                                </button>
                            ))}
                        </div>
                    )}
                </Animate>

                <Animate delay={150} className="lg:pt-4">
                    {product.category && (
                        <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                            {product.category.name}
                        </span>
                    )}
                    <h1 className="mt-4 text-4xl font-semibold md:text-5xl">
                        {product.name}
                    </h1>
                    <p className="mt-4 text-2xl font-semibold tabular-nums">
                        {formatPrice(product.base_price)}
                    </p>
                    {product.description && (
                        <p className="mt-6 leading-relaxed text-stone-600">
                            {product.description}
                        </p>
                    )}

                    <form
                        onSubmit={submit}
                        className="mt-8 space-y-7 border-t border-stone-200 pt-8"
                    >
                        {colors.length > 0 && (
                            <div>
                                <p className="mb-3 text-sm font-medium">
                                    Color:{' '}
                                    <span className="text-stone-500">
                                        {color}
                                    </span>
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    {colors.map((item) => (
                                        <button
                                            key={item}
                                            type="button"
                                            onClick={() => choose(item, size)}
                                            aria-label={item}
                                            aria-pressed={color === item}
                                            title={item}
                                            className={cn(
                                                'size-10 rounded-full ring-offset-2 transition active:scale-95',
                                                color === item
                                                    ? 'ring-2 ring-stone-900'
                                                    : 'ring-1 ring-stone-300 hover:ring-stone-500',
                                            )}
                                            style={{
                                                backgroundColor: colorHex(item),
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {sizes.length > 0 && (
                            <div>
                                <p className="mb-3 text-sm font-medium">Size</p>
                                <div className="flex flex-wrap gap-2">
                                    {sizes.map((item) => (
                                        <button
                                            key={item}
                                            type="button"
                                            disabled={stockFor(item) === 0}
                                            onClick={() => choose(color, item)}
                                            aria-pressed={size === item}
                                            className={cn(
                                                'h-11 min-w-14 rounded-xl border px-4 text-sm font-medium transition active:scale-95 disabled:cursor-not-allowed disabled:border-dashed disabled:text-stone-300 disabled:line-through',
                                                size === item
                                                    ? 'border-stone-900 bg-stone-900 text-white'
                                                    : 'border-stone-300 bg-white hover:border-stone-900',
                                            )}
                                        >
                                            {item}
                                        </button>
                                    ))}
                                </div>
                                {selected ? (
                                    <p className="mt-3 flex items-center gap-2 text-sm text-stone-600">
                                        <span
                                            className={cn(
                                                'size-2 rounded-full',
                                                lowStock
                                                    ? 'bg-amber-500'
                                                    : 'bg-emerald-500',
                                            )}
                                        />
                                        {lowStock
                                            ? `Only ${selected.stock_quantity} left`
                                            : 'In stock and ready to ship'}
                                    </p>
                                ) : (
                                    <p className="mt-3 text-sm text-stone-500">
                                        Choose a size to see availability.
                                    </p>
                                )}
                            </div>
                        )}

                        {(form.errors.variant_id || form.errors.quantity) && (
                            <Alert
                                message={
                                    form.errors.quantity ??
                                    'Please choose a color and size.'
                                }
                            />
                        )}

                        <div className="flex flex-wrap items-center gap-3">
                            <QuantityStepper
                                value={form.data.quantity}
                                onChange={(value) =>
                                    form.setData('quantity', value)
                                }
                                max={selected?.stock_quantity}
                            />
                            {auth.user ? (
                                <Button
                                    type="submit"
                                    loading={form.processing}
                                    disabled={!selected}
                                    className="flex-1 py-3"
                                >
                                    <ShoppingBag className="size-4" />
                                    Add to cart
                                </Button>
                            ) : (
                                <ButtonLink
                                    href="/login"
                                    className="flex-1 py-3"
                                >
                                    Log in to buy
                                </ButtonLink>
                            )}
                        </div>
                    </form>

                    <ul className="mt-8 space-y-3 rounded-2xl bg-brand-50/70 p-5 text-sm text-stone-700">
                        {perks.map(({ icon: Icon, text }) => (
                            <li key={text} className="flex items-center gap-3">
                                <Icon className="size-4.5 text-brand-600" />
                                {text}
                            </li>
                        ))}
                    </ul>
                </Animate>
            </div>

            {related.length > 0 && (
                <Section
                    eyebrow="More to love"
                    title="You may also like"
                    className="mt-24"
                >
                    <ProductGrid products={related} />
                </Section>
            )}
        </StoreLayout>
    );
}
