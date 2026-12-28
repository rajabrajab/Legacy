import { Head, router } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import Button from '@/components/button';
import FilterChip from '@/components/filter-chip';
import { SearchInput } from '@/components/form-fields';
import PageHeader from '@/components/page-header';
import Pagination from '@/components/pagination';
import ProductGrid from '@/components/product-grid';
import StoreLayout from '@/layouts/store-layout';
import type { Category, Paginated, Product } from '@/types/models';

type ProductsProps = {
    products: Paginated<Product>;
    categories: Category[];
    filters: { search: string; category: string };
};

export default function Products({
    products,
    categories,
    filters,
}: ProductsProps) {
    const [search, setSearch] = useState(filters.search);
    const total = products.meta.total;

    function submit(event: FormEvent) {
        event.preventDefault();
        router.get(
            '/products',
            { search, category: filters.category },
            { preserveState: true },
        );
    }

    function shopUrl(category: number | string) {
        const params = new URLSearchParams();

        if (category) {
            params.set('category', String(category));
        }

        if (filters.search) {
            params.set('search', filters.search);
        }

        const query = params.toString();

        return query ? `/products?${query}` : '/products';
    }

    return (
        <StoreLayout>
            <Head title="Shop" />
            <PageHeader
                title="Shop"
                description={`${total} ${total === 1 ? 'product' : 'products'} to explore`}
            >
                <form onSubmit={submit} className="flex w-full gap-2 sm:w-auto">
                    <SearchInput
                        value={search}
                        onChange={setSearch}
                        placeholder="Search products"
                    />
                    <Button type="submit">Search</Button>
                </form>
            </PageHeader>

            <div className="mb-10 flex flex-wrap gap-2">
                <FilterChip href={shopUrl('')} active={!filters.category}>
                    All
                </FilterChip>
                {categories.map((item) => (
                    <FilterChip
                        key={item.id}
                        href={shopUrl(item.id)}
                        active={filters.category === String(item.id)}
                    >
                        {item.name}
                    </FilterChip>
                ))}
            </div>

            <ProductGrid products={products.data} />
            <Pagination links={products.meta.links} />
        </StoreLayout>
    );
}
