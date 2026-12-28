import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import ColorSwatch from '@/components/color-swatch';
import ProductImage from '@/components/product-image';
import { formatPrice, unique } from '@/lib/utils';
import type { Product } from '@/types/models';

export default function ProductCard({ product }: { product: Product }) {
    const variants = product.variants ?? [];
    const colors = unique(variants.map((variant) => variant.color));
    const soldOut =
        variants.length > 0 &&
        variants.every((variant) => variant.stock_quantity === 0);

    return (
        <Link href={`/products/${product.id}`} prefetch className="group block">
            <div className="relative hover-zoom rounded-3xl bg-stone-100 shadow-sm ring-1 ring-black/5">
                <ProductImage
                    url={product.primary_image?.image_url}
                    alt={product.name}
                    className="aspect-[4/5] w-full"
                />
                {soldOut && (
                    <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-stone-700 shadow-sm backdrop-blur">
                        Sold out
                    </span>
                )}
                <span className="absolute right-3 bottom-3 flex size-10 translate-y-2 items-center justify-center rounded-full bg-white text-stone-900 opacity-0 shadow-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="size-4" />
                </span>
            </div>
            <div className="mt-4 px-1">
                <p className="text-xs tracking-wider text-stone-500 uppercase">
                    {product.category?.name}
                </p>
                <h3 className="mt-1 line-clamp-2 font-sans font-medium text-stone-900 transition group-hover:text-brand-700">
                    {product.name}
                </h3>
                <div className="mt-2 flex items-center justify-between gap-3">
                    <p className="font-semibold tabular-nums">
                        {formatPrice(product.base_price)}
                    </p>
                    {colors.length > 0 && (
                        <div className="flex items-center gap-1.5">
                            {colors.map((color) => (
                                <ColorSwatch key={color} color={color} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </Link>
    );
}
