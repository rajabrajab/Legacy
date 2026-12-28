import { Head, router, usePage } from '@inertiajs/react';
import { Pencil, Plus, Tags, Trash2 } from 'lucide-react';
import Alert from '@/components/alert';
import Badge from '@/components/badge';
import Button, { ButtonLink } from '@/components/button';
import EmptyState from '@/components/empty-state';
import Table from '@/components/table';
import AdminLayout from '@/layouts/admin-layout';
import type { Category } from '@/types/models';

export default function Categories({ categories }: { categories: Category[] }) {
    const { errors } = usePage().props as { errors: Record<string, string> };

    function remove(category: Category) {
        if (window.confirm(`Delete ${category.name}?`)) {
            router.delete(`/categories/${category.id}`, {
                preserveScroll: true,
            });
        }
    }

    return (
        <AdminLayout
            title="Categories"
            action={
                <ButtonLink href="/categories/create">
                    <Plus className="size-4" />
                    New category
                </ButtonLink>
            }
        >
            <Head title="Categories" />
            <Alert message={errors.category} />
            {categories.length === 0 ? (
                <EmptyState
                    icon={Tags}
                    title="No categories yet"
                    description="Create a category to group your products."
                />
            ) : (
                <Table headers={['Name', 'Products', 'Status', '']}>
                    {categories.map((category) => (
                        <tr key={category.id}>
                            <td>
                                <div className="flex items-center gap-3">
                                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                                        <Tags className="size-4" />
                                    </span>
                                    <div>
                                        <p className="font-medium">
                                            {category.name}
                                        </p>
                                        {category.description && (
                                            <p className="text-xs text-stone-500">
                                                {category.description}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </td>
                            <td className="tabular-nums">
                                {category.products_count}
                            </td>
                            <td>
                                <Badge
                                    value={
                                        category.is_active
                                            ? 'active'
                                            : 'inactive'
                                    }
                                />
                            </td>
                            <td>
                                <div className="flex justify-end gap-1">
                                    <ButtonLink
                                        href={`/categories/${category.id}/edit`}
                                        variant="ghost"
                                        aria-label={`Edit ${category.name}`}
                                        title="Edit"
                                        className="size-9 p-0"
                                    >
                                        <Pencil className="size-4" />
                                    </ButtonLink>
                                    <Button
                                        variant="ghost"
                                        aria-label={`Delete ${category.name}`}
                                        title="Delete"
                                        onClick={() => remove(category)}
                                        className="size-9 p-0 hover:bg-red-50 hover:text-red-600"
                                    >
                                        <Trash2 className="size-4" />
                                    </Button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </Table>
            )}
        </AdminLayout>
    );
}
