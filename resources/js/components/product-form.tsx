import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import Button from '@/components/button';
import { Checkbox, SelectInput, TextArea } from '@/components/form-fields';
import TextInput from '@/components/text-input';
import type { Category, Product } from '@/types/models';

type ProductFormProps = {
    product?: Product;
    categories: Category[];
};

export default function ProductForm({ product, categories }: ProductFormProps) {
    const form = useForm({
        category_id: product ? String(product.category_id) : '',
        name: product?.name ?? '',
        description: product?.description ?? '',
        base_price: product?.base_price ?? '',
        is_active: product?.is_active ?? true,
    });

    function submit(event: FormEvent) {
        event.preventDefault();

        if (product) {
            form.put(`/products/${product.id}`, { preserveScroll: true });
        } else {
            form.post('/products');
        }
    }

    return (
        <form onSubmit={submit} className="space-y-4">
            <TextInput
                id="name"
                label="Name"
                value={form.data.name}
                onChange={(e) => form.setData('name', e.target.value)}
                error={form.errors.name}
                required
            />
            <SelectInput
                id="category_id"
                label="Category"
                value={form.data.category_id}
                onChange={(e) => form.setData('category_id', e.target.value)}
                error={form.errors.category_id}
                required
            >
                <option value="">Choose a category</option>
                {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                        {category.name}
                    </option>
                ))}
            </SelectInput>
            <TextInput
                id="base_price"
                label="Price"
                type="number"
                step="0.01"
                min="0"
                value={form.data.base_price}
                onChange={(e) => form.setData('base_price', e.target.value)}
                error={form.errors.base_price}
                required
            />
            <TextArea
                id="description"
                label="Description"
                value={form.data.description}
                onChange={(e) => form.setData('description', e.target.value)}
                error={form.errors.description}
            />
            <Checkbox
                id="is_active"
                label="Visible in the store"
                checked={form.data.is_active}
                onChange={(e) => form.setData('is_active', e.target.checked)}
            />
            <Button type="submit" loading={form.processing}>
                Save
            </Button>
        </form>
    );
}
