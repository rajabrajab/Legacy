import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import Button from '@/components/button';
import Card from '@/components/card';
import { Checkbox, TextArea } from '@/components/form-fields';
import TextInput from '@/components/text-input';
import AdminLayout from '@/layouts/admin-layout';
import type { Category } from '@/types/models';

export default function CategoryForm({
    category,
}: {
    category: Category | null;
}) {
    const form = useForm({
        name: category?.name ?? '',
        description: category?.description ?? '',
        is_active: category?.is_active ?? true,
    });

    function submit(event: FormEvent) {
        event.preventDefault();

        if (category) {
            form.put(`/categories/${category.id}`);
        } else {
            form.post('/categories');
        }
    }

    const title = category ? 'Edit category' : 'New category';

    return (
        <AdminLayout title={title}>
            <Head title={title} />
            <Card className="max-w-xl">
                <form onSubmit={submit} className="space-y-4">
                    <TextInput
                        id="name"
                        label="Name"
                        value={form.data.name}
                        onChange={(e) => form.setData('name', e.target.value)}
                        error={form.errors.name}
                        required
                    />
                    <TextArea
                        id="description"
                        label="Description"
                        value={form.data.description}
                        onChange={(e) =>
                            form.setData('description', e.target.value)
                        }
                        error={form.errors.description}
                    />
                    <Checkbox
                        id="is_active"
                        label="Active"
                        checked={form.data.is_active}
                        onChange={(e) =>
                            form.setData('is_active', e.target.checked)
                        }
                    />
                    <Button type="submit" loading={form.processing}>
                        Save
                    </Button>
                </form>
            </Card>
        </AdminLayout>
    );
}
