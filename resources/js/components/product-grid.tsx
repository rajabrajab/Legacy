import { SearchX } from 'lucide-react';
import Animate from '@/components/animate';
import { ButtonLink } from '@/components/button';
import EmptyState from '@/components/empty-state';
import ProductCard from '@/components/product-card';
import type { Product } from '@/types/models';

export default function ProductGrid({ products }: { products: Product[] }) {
    if (products.length === 0) {
        return (
            <EmptyState
                icon={SearchX}
                title="No products found"
                description="Try another search or pick a different category."
                action={
                    <ButtonLink href="/products" variant="secondary">
                        Clear filters
                    </ButtonLink>
                }
            />
        );
    }

    return (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product, index) => (
                <Animate key={product.id} delay={Math.min(index, 8) * 40}>
                    <ProductCard product={product} />
                </Animate>
            ))}
        </div>
    );
}
