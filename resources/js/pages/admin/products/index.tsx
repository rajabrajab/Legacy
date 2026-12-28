import { Head, router, usePage } from '@inertiajs/react';
import { Pencil, Plus, Shirt, Trash2 } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import Alert from '@/components/alert';
import Badge from '@/components/badge';
import Button, { ButtonLink } from '@/components/button';
import EmptyState from '@/components/empty-state';
import { SearchInput } from '@/components/form-fields';
import Pagination from '@/components/pagination';
import ProductImage from '@/components/product-image';
import Table from '@/components/table';
import AdminLayout from '@/layouts/admin-layout';
import { cn, formatPrice } from '@/lib/utils';
import type { Paginated, Product } from '@/types/models';

type ProductsProps = {
    products: Paginated<Product>;
    search: string;
};

export default function Products({ products, search }: ProductsProps) {
    const { errors } = usePage().props as { errors: Record<string, string> };
    const [query, setQuery] = useState(search);

    function submit(event: FormEvent) {
        event.preventDefault();
        router.get('/products', { search: query }, { preserveState: true });
    }

    function remove(product: Product) {
        if (window.confirm(`Delete ${product.name}?`)) {
            router.delete(`/products/${product.id}`, { preserveScroll: true });
        }
    }

    return (
        <AdminLayout
            title="Products"
            action={
                <ButtonLink href="/products/create">
                    <Plus className="size-4" />
                    New product
                </ButtonLink>
            }
        >
            <Head title="Products" />
            <Alert message={errors.product} />
            <form onSubmit={submit} className="mb-6 flex gap-2">
                <SearchInput
                    value={query}
                    onChange={setQuery}
                    placeholder="Search by name"
                />
                <Button type="submit" variant="secondary">
                    Search
                </Button>
            </form>

            {products.data.length === 0 ? (
                <EmptyState
                    icon={Shirt}
                    title="No products found"
                    description={
                        search
                            ? 'Try a different search.'
                            : 'Add your first product to start selling.'
                    }
                    action={
                        <ButtonLink href="/products/create">
                            New product
                        </ButtonLink>
                    }
                />
            ) : (
                <Table
                    headers={[
                        'Product',
                        'Category',
                        'Price',
                        'Stock',
                        'Status',
                        '',
                    ]}
                >
                    {products.data.map((product) => {
                        const stock = Number(
                            product.variants_sum_stock_quantity ?? 0,
                        );

                        return (
                            <tr key={product.id}>
                                <td>
                                    <div className="flex items-center gap-3">
                                        <ProductImage
                                            url={
                                                product.primary_image?.image_url
                                            }
                                            alt=""
                                            className="h-14 w-12 shrink-0 rounded-lg"
                                        />
                                        <span className="font-medium">
                                            {product.name}
                                        </span>
                                    </div>
                                </td>
                                <td className="text-stone-500">
                                    {product.category?.name}
                                </td>
                                <td className="tabular-nums">
                                    {formatPrice(product.base_price)}
                                </td>
                                <td
                                    className={cn(
                                        'tabular-nums',
                                        stock === 0 &&
                                            'font-medium text-red-600',
                                        stock > 0 &&
                                            stock <= 10 &&
                                            'font-medium text-amber-600',
                                    )}
                                >
                                    {stock}
                                </td>
                                <td>
                                    <Badge
                                        value={
                                            product.is_active
                                                ? 'active'
                                                : 'inactive'
                                        }
                                    />
                                </td>
                                <td>
                                    <div className="flex justify-end gap-1">
                                        <ButtonLink
                                            href={`/products/${product.id}/edit`}
                                            variant="ghost"
                                            aria-label={`Edit ${product.name}`}
                                            title="Edit"
                                            className="size-9 p-0"
                                        >
                                            <Pencil className="size-4" />
                                        </ButtonLink>
                                        <Button
                                            variant="ghost"
                                            aria-label={`Delete ${product.name}`}
                                            title="Delete"
                                            onClick={() => remove(product)}
                                            className="size-9 p-0 hover:bg-red-50 hover:text-red-600"
                                        >
                                            <Trash2 className="size-4" />
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </Table>
            )}
            <Pagination links={products.meta.links} />
        </AdminLayout>
    );
}
