import { Head } from '@inertiajs/react';
import Card from '@/components/card';
import ProductForm from '@/components/product-form';
import AdminLayout from '@/layouts/admin-layout';
import type { Category } from '@/types/models';

export default function CreateProduct({
    categories,
}: {
    categories: Category[];
}) {
    return (
        <AdminLayout title="New product">
            <Head title="New product" />
            <Card className="max-w-xl">
                <ProductForm categories={categories} />
            </Card>
        </AdminLayout>
    );
}
