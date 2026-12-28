<?php

namespace App\Services;

use App\Models\Category;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Validation\ValidationException;

class CategoryService
{
    public function __construct(private AdminLogService $logs) {}

    public function all(): Collection
    {
        return Category::withCount('products')->orderBy('name')->get();
    }

    public function active(): Collection
    {
        return Category::where('is_active', true)->orderBy('name')->get();
    }

    public function create(array $data): Category
    {
        $category = Category::create($data);

        $this->logs->log('create', $category, "Created category {$category->name}");

        return $category;
    }

    public function update(Category $category, array $data): Category
    {
        $category->update($data);

        $this->logs->log('update', $category, "Updated category {$category->name}");

        return $category;
    }

    public function delete(Category $category): void
    {
        if ($category->products()->exists()) {
            throw ValidationException::withMessages([
                'category' => 'This category has products. Move or delete them first.',
            ]);
        }

        $this->logs->log('delete', $category, "Deleted category {$category->name}");

        $category->delete();
    }
}
