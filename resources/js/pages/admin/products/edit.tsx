import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    ImagePlus,
    Images,
    Package,
    Pencil,
    Plus,
    Star,
    Trash2,
} from 'lucide-react';
import type { FormEvent } from 'react';
import Alert from '@/components/alert';
import Button from '@/components/button';
import Card from '@/components/card';
import ColorSwatch from '@/components/color-swatch';
import { fieldClass } from '@/components/form-fields';
import ProductForm from '@/components/product-form';
import ProductImage from '@/components/product-image';
import Table from '@/components/table';
import AdminLayout from '@/layouts/admin-layout';
import { cn } from '@/lib/utils';
import type { Category, Product, Variant } from '@/types/models';

type EditProductProps = {
    product: Product;
    categories: Category[];
};

const smallIconButton =
    'flex size-8 items-center justify-center rounded-full bg-white/90 text-stone-700 shadow-sm backdrop-blur transition hover:bg-white';

function VariantRow({ variant }: { variant: Variant }) {
    const form = useForm({
        size: variant.size,
        color: variant.color,
        stock_quantity: variant.stock_quantity,
    });

    function save() {
        form.put(`/variants/${variant.id}`, { preserveScroll: true });
    }

    function remove() {
        if (window.confirm('Delete this variant?')) {
            router.delete(`/variants/${variant.id}`, { preserveScroll: true });
        }
    }

    return (
        <tr>
            <td>
                <input
                    aria-label="Size"
                    value={form.data.size}
                    onChange={(e) => form.setData('size', e.target.value)}
                    className={cn(fieldClass, 'w-20')}
                />
            </td>
            <td>
                <div className="flex items-center gap-2">
                    <ColorSwatch color={form.data.color} className="size-5" />
                    <input
                        aria-label="Color"
                        value={form.data.color}
                        onChange={(e) => form.setData('color', e.target.value)}
                        className={cn(fieldClass, 'w-40')}
                    />
                </div>
            </td>
            <td>
                <input
                    aria-label="Stock"
                    type="number"
                    min={0}
                    value={form.data.stock_quantity}
                    onChange={(e) =>
                        form.setData('stock_quantity', Number(e.target.value))
                    }
                    className={cn(fieldClass, 'w-24 tabular-nums')}
                />
            </td>
            <td>
                <div className="flex items-center justify-end gap-1">
                    <Button
                        variant="secondary"
                        onClick={save}
                        loading={form.processing}
                        disabled={!form.isDirty}
                        className="px-4 py-2 text-xs"
                    >
                        Save
                    </Button>
                    <Button
                        variant="ghost"
                        onClick={remove}
                        aria-label="Delete variant"
                        title="Delete"
                        className="size-9 p-0 hover:bg-red-50 hover:text-red-600"
                    >
                        <Trash2 className="size-4" />
                    </Button>
                </div>
            </td>
        </tr>
    );
}

function NewVariantForm({ productId }: { productId: number }) {
    const form = useForm({ size: '', color: '', stock_quantity: 0 });

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post(`/products/${productId}/variants`, {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    }

    return (
        <form
            onSubmit={submit}
            className="mt-4 flex flex-wrap items-end gap-2 rounded-2xl bg-stone-50 p-4"
        >
            <input
                aria-label="New size"
                placeholder="Size"
                value={form.data.size}
                onChange={(e) => form.setData('size', e.target.value)}
                className={cn(fieldClass, 'w-24')}
                required
            />
            <input
                aria-label="New color"
                placeholder="Color"
                value={form.data.color}
                onChange={(e) => form.setData('color', e.target.value)}
                className={cn(fieldClass, 'w-36')}
                required
            />
            <input
                aria-label="New stock"
                type="number"
                min={0}
                placeholder="Stock"
                value={form.data.stock_quantity}
                onChange={(e) =>
                    form.setData('stock_quantity', Number(e.target.value))
                }
                className={cn(fieldClass, 'w-24')}
            />
            <Button type="submit" loading={form.processing}>
                <Plus className="size-4" />
                Add variant
            </Button>
        </form>
    );
}

function ImageUpload({ productId }: { productId: number }) {
    const form = useForm<{ image: File | null }>({ image: null });

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post(`/products/${productId}/images`, {
            preserveScroll: true,
            forceFormData: true,
            onSuccess: () => form.reset(),
        });
    }

    return (
        <form
            onSubmit={submit}
            className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-dashed border-stone-300 p-4"
        >
            <input
                key={form.data.image ? 'selected' : 'empty'}
                type="file"
                accept="image/*"
                aria-label="Choose an image"
                onChange={(e) =>
                    form.setData('image', e.target.files?.[0] ?? null)
                }
                className="min-w-0 flex-1 text-sm text-stone-500 file:mr-3 file:rounded-full file:border-0 file:bg-stone-100 file:px-4 file:py-2 file:text-sm file:font-medium file:text-stone-700 hover:file:bg-stone-200"
            />
            <Button
                type="submit"
                loading={form.processing}
                disabled={!form.data.image}
            >
                <ImagePlus className="size-4" />
                Upload
            </Button>
            {form.errors.image && (
                <p className="w-full text-sm text-red-600">
                    {form.errors.image}
                </p>
            )}
        </form>
    );
}

export default function EditProduct({ product, categories }: EditProductProps) {
    const { errors } = usePage().props as { errors: Record<string, string> };

    return (
        <AdminLayout
            title={`Edit ${product.name}`}
            action={
                <Link
                    href="/products"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 transition hover:text-stone-900"
                >
                    <ArrowLeft className="size-4" />
                    All products
                </Link>
            }
        >
            <Head title={`Edit ${product.name}`} />
            <Alert message={errors.variant ?? errors.product} />
            <div className="grid gap-6 xl:grid-cols-2">
                <Card title="Details" icon={Pencil} className="h-fit">
                    <ProductForm product={product} categories={categories} />
                </Card>

                <Card title="Images" icon={Images} className="h-fit">
                    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                        {product.images?.map((image) => (
                            <div
                                key={image.id}
                                className={cn(
                                    'group relative animate-scale-in overflow-hidden rounded-2xl ring-2',
                                    image.is_primary
                                        ? 'ring-brand-500'
                                        : 'ring-transparent',
                                )}
                            >
                                <ProductImage
                                    url={image.image_url}
                                    alt={product.name}
                                    className="aspect-[4/5] w-full"
                                />
                                {image.is_primary && (
                                    <span className="absolute top-2 left-2 rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white uppercase">
                                        Main
                                    </span>
                                )}
                                <div className="absolute right-2 bottom-2 flex gap-1.5">
                                    {!image.is_primary && (
                                        <button
                                            type="button"
                                            aria-label="Set as main image"
                                            title="Set as main image"
                                            className={smallIconButton}
                                            onClick={() =>
                                                router.put(
                                                    `/images/${image.id}`,
                                                    {},
                                                    {
                                                        preserveScroll: true,
                                                    },
                                                )
                                            }
                                        >
                                            <Star className="size-3.5" />
                                        </button>
                                    )}
                                    <button
                                        type="button"
                                        aria-label="Delete image"
                                        title="Delete image"
                                        className={cn(
                                            smallIconButton,
                                            'hover:text-red-600',
                                        )}
                                        onClick={() =>
                                            router.delete(
                                                `/images/${image.id}`,
                                                { preserveScroll: true },
                                            )
                                        }
                                    >
                                        <Trash2 className="size-3.5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <ImageUpload productId={product.id} />
                </Card>

                <Card
                    title="Sizes, colors and stock"
                    icon={Package}
                    className="xl:col-span-2"
                >
                    <Table headers={['Size', 'Color', 'Stock', '']}>
                        {product.variants?.map((variant) => (
                            <VariantRow
                                key={`${variant.id}-${variant.stock_quantity}-${variant.size}-${variant.color}`}
                                variant={variant}
                            />
                        ))}
                    </Table>
                    <NewVariantForm productId={product.id} />
                </Card>
            </div>
        </AdminLayout>
    );
}
