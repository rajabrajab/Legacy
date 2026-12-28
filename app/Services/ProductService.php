<?php

namespace App\Services;

use App\Models\Product;
use App\Models\ProductImage;
use App\Models\ProductVariant;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\UploadedFile;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

class ProductService
{
    public function __construct(private AdminLogService $logs) {}

    public function paginateForAdmin(?string $search): LengthAwarePaginator
    {
        return Product::with(['category:id,name', 'primaryImage'])
            ->withSum('variants', 'stock_quantity')
            ->when($search, fn ($query) => $query->where('name', 'like', "%{$search}%"))
            ->latest('id')
            ->paginate(15)
            ->withQueryString();
    }

    public function paginateForStore(?string $search, ?int $categoryId): LengthAwarePaginator
    {
        return $this->storeQuery()
            ->when($search, fn ($query) => $query->where('name', 'like', "%{$search}%"))
            ->when($categoryId, fn ($query) => $query->where('category_id', $categoryId))
            ->latest('id')
            ->paginate(12)
            ->withQueryString();
    }

    public function latest(int $count): Collection
    {
        return $this->storeQuery()->latest('id')->take($count)->get();
    }

    public function findForStore(int $id): Product
    {
        return $this->storeQuery()
            ->with(['images' => fn ($query) => $query->orderByDesc('is_primary')])
            ->findOrFail($id);
    }

    public function related(Product $product, int $count): Collection
    {
        return $this->storeQuery()
            ->where('category_id', $product->category_id)
            ->whereKeyNot($product->id)
            ->latest('id')
            ->take($count)
            ->get();
    }

    public function create(array $data): Product
    {
        $product = Product::create($data);

        $this->logs->log('create', $product, "Created product {$product->name}");

        return $product;
    }

    public function update(Product $product, array $data): Product
    {
        $product->update($data);

        $this->logs->log('update', $product, "Updated product {$product->name}");

        return $product;
    }

    public function delete(Product $product): void
    {
        if ($product->variants()->whereHas('orderItems')->exists()) {
            throw ValidationException::withMessages([
                'product' => 'This product has orders. Deactivate it instead of deleting it.',
            ]);
        }

        foreach ($product->images as $image) {
            $this->deleteImageFile($image);
        }

        $this->logs->log('delete', $product, "Deleted product {$product->name}");

        $product->delete();
    }

    public function addImage(Product $product, UploadedFile $file): ProductImage
    {
        $path = $file->store('products', 'public');

        $image = $product->images()->create([
            'image_url' => Storage::url($path),
            'is_primary' => ! $product->images()->exists(),
        ]);

        $this->logs->log('create', $image, "Added image to product {$product->name}");

        return $image;
    }

    public function setPrimaryImage(ProductImage $image): void
    {
        ProductImage::where('product_id', $image->product_id)->update(['is_primary' => false]);
        $image->update(['is_primary' => true]);

        $this->logs->log('update', $image, 'Set primary image');
    }

    public function deleteImage(ProductImage $image): void
    {
        $this->deleteImageFile($image);

        $this->logs->log('delete', $image, 'Deleted product image');

        $image->delete();

        if ($image->is_primary) {
            ProductImage::where('product_id', $image->product_id)->first()?->update(['is_primary' => true]);
        }
    }

    public function addVariant(Product $product, array $data): ProductVariant
    {
        $variant = $product->variants()->create($data);

        $this->logs->log('create', $variant, "Added variant {$variant->size} / {$variant->color} to {$product->name}");

        return $variant;
    }

    public function updateVariant(ProductVariant $variant, array $data): ProductVariant
    {
        $variant->update($data);

        $this->logs->log('update', $variant, "Updated variant {$variant->size} / {$variant->color}");

        return $variant;
    }

    public function deleteVariant(ProductVariant $variant): void
    {
        if ($variant->orderItems()->exists()) {
            throw ValidationException::withMessages([
                'variant' => 'This variant has orders. Set its stock to 0 instead.',
            ]);
        }

        $this->logs->log('delete', $variant, "Deleted variant {$variant->size} / {$variant->color}");

        $variant->delete();
    }

    private function storeQuery()
    {
        return Product::with(['category:id,name', 'primaryImage', 'variants'])
            ->where('is_active', true)
            ->whereHas('category', fn ($query) => $query->where('is_active', true));
    }

    private function deleteImageFile(ProductImage $image): void
    {
        Storage::disk('public')->delete(str_replace('/storage/', '', $image->image_url));
    }
}
