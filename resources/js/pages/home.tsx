import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Banknote, Sparkles, Truck } from 'lucide-react';
import Animate from '@/components/animate';
import { ButtonLink } from '@/components/button';
import ProductGrid from '@/components/product-grid';
import ProductImage from '@/components/product-image';
import Section from '@/components/section';
import StoreLayout from '@/layouts/store-layout';
import { cn, formatPrice } from '@/lib/utils';
import type { Category, Product } from '@/types/models';

type HomeProps = {
    products: Product[];
    categories: Category[];
};

export default function Home({ products, categories }: HomeProps) {
    const featured = products.slice(0, 2);
    const showcase = products.slice(2, 4);

    function coverFor(category: Category) {
        return products.find((product) => product.category?.id === category.id)
            ?.primary_image?.image_url;
    }

    return (
        <StoreLayout>
            <Head title="Home" />

            <section className="relative mb-20 overflow-hidden rounded-[2rem] bg-brand-50 px-6 py-12 sm:px-10 md:px-14 md:py-16">
                <div className="pointer-events-none absolute -top-32 -right-24 size-[28rem] rounded-full bg-brand-200/60 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-40 -left-24 size-96 rounded-full bg-amber-100/80 blur-3xl" />
                <div className="relative grid items-center gap-12 md:grid-cols-2">
                    <div>
                        <Animate>
                            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-brand-700 shadow-sm ring-1 ring-brand-100">
                                <Sparkles className="size-3.5" />
                                New season collection
                            </span>
                        </Animate>
                        <Animate delay={100}>
                            <h1 className="mt-6 text-5xl leading-[1.05] font-semibold text-balance sm:text-6xl lg:text-7xl">
                                Wear your{' '}
                                <span className="text-brand-600 italic">
                                    story
                                </span>
                                .
                            </h1>
                        </Animate>
                        <Animate delay={200}>
                            <p className="mt-6 max-w-md text-lg leading-relaxed text-stone-600">
                                Timeless, comfortable clothes for men, women and
                                kids, made for every day.
                            </p>
                        </Animate>
                        <Animate
                            delay={300}
                            className="mt-8 flex flex-wrap items-center gap-5"
                        >
                            <ButtonLink
                                href="/products"
                                className="px-7 py-3.5"
                            >
                                Shop the collection
                                <ArrowRight className="size-4" />
                            </ButtonLink>
                            <a
                                href="#categories"
                                className="text-sm font-medium text-stone-700 underline-offset-4 hover:underline"
                            >
                                Browse categories
                            </a>
                        </Animate>
                        <Animate
                            delay={400}
                            className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-stone-600"
                        >
                            <span className="flex items-center gap-2">
                                <Truck className="size-4 text-brand-600" />
                                Free delivery
                            </span>
                            <span className="flex items-center gap-2">
                                <Banknote className="size-4 text-brand-600" />
                                Cash on delivery
                            </span>
                        </Animate>
                    </div>
                    <div className="grid grid-cols-2 gap-4 sm:gap-5">
                        {featured.map((product, index) => (
                            <Animate
                                key={product.id}
                                type="scale-in"
                                delay={200 + index * 150}
                                className={index === 1 ? 'mt-12' : ''}
                            >
                                <Link
                                    href={`/products/${product.id}`}
                                    className="relative block hover-zoom rounded-3xl shadow-xl ring-1 shadow-brand-900/10 ring-black/5"
                                >
                                    <ProductImage
                                        url={product.primary_image?.image_url}
                                        alt={product.name}
                                        className="aspect-[4/5] w-full"
                                    />
                                    <span className="absolute inset-x-3 bottom-3 flex flex-col gap-0.5 rounded-2xl bg-white/90 px-3 py-2.5 text-xs shadow-sm backdrop-blur sm:px-4 sm:text-sm">
                                        <span className="truncate font-medium">
                                            {product.name}
                                        </span>
                                        <span className="font-semibold text-brand-700">
                                            {formatPrice(product.base_price)}
                                        </span>
                                    </span>
                                </Link>
                            </Animate>
                        ))}
                    </div>
                </div>
            </section>

            <Section
                id="categories"
                eyebrow="Find your fit"
                title="Shop by category"
            >
                <div className="grid gap-5 sm:grid-cols-3">
                    {categories.map((category, index) => (
                        <Animate key={category.id} delay={index * 80}>
                            <Link
                                href={`/products?category=${category.id}`}
                                prefetch
                                className="group relative block aspect-square hover-zoom rounded-3xl bg-stone-200 sm:aspect-[4/5]"
                            >
                                <ProductImage
                                    url={coverFor(category)}
                                    alt=""
                                    className="size-full"
                                />
                                <span className="absolute inset-0 bg-linear-to-t from-stone-950/75 via-stone-950/10 to-transparent" />
                                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                                    <span>
                                        <span className="block font-display text-3xl font-semibold">
                                            {category.name}
                                        </span>
                                        {category.description && (
                                            <span className="mt-1 block text-sm text-white/80">
                                                {category.description}
                                            </span>
                                        )}
                                    </span>
                                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-stone-900 transition duration-300 group-hover:bg-brand-500 group-hover:text-white">
                                        <ArrowRight className="size-5" />
                                    </span>
                                </span>
                            </Link>
                        </Animate>
                    ))}
                </div>
            </Section>

            <Section
                eyebrow="Just in"
                title="New arrivals"
                action={
                    <Link
                        href="/products"
                        className="group flex items-center gap-1.5 text-sm font-medium text-stone-600 transition hover:text-stone-900"
                    >
                        View all
                        <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                    </Link>
                }
            >
                <ProductGrid products={products} />
            </Section>

            <section className="reveal grid overflow-hidden rounded-[2rem] bg-stone-900 text-white md:grid-cols-2">
                <div className="flex flex-col justify-center p-8 sm:p-12 md:p-14">
                    <p className="text-xs font-semibold tracking-[0.2em] text-brand-300 uppercase">
                        Made to last
                    </p>
                    <h2 className="mt-4 text-4xl leading-tight font-semibold text-balance md:text-5xl">
                        Quality you can feel, every single day.
                    </h2>
                    <p className="mt-5 max-w-md leading-relaxed text-stone-300">
                        Soft fabrics, honest prices and styles that stay in your
                        wardrobe for years, not weeks.
                    </p>
                    <ButtonLink
                        href="/products"
                        variant="light"
                        className="mt-8 self-start px-7 py-3.5"
                    >
                        Explore the collection
                        <ArrowRight className="size-4" />
                    </ButtonLink>
                </div>
                <div className="grid grid-cols-2 items-start gap-4 p-6 sm:p-8">
                    {showcase.map((product, index) => (
                        <Link
                            key={product.id}
                            href={`/products/${product.id}`}
                            className={cn(
                                'block hover-zoom rounded-3xl',
                                index === 1 && 'mt-10',
                            )}
                        >
                            <ProductImage
                                url={product.primary_image?.image_url}
                                alt={product.name}
                                className="aspect-[4/5] w-full"
                            />
                        </Link>
                    ))}
                </div>
            </section>
        </StoreLayout>
    );
}
