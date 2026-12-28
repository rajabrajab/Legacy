<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\CategoryRequest;
use App\Http\Resources\CategoryResource;
use App\Models\Category;
use App\Services\CategoryService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function __construct(private CategoryService $categories) {}

    public function index(): Response
    {
        return Inertia::render('admin/categories/index', [
            'categories' => CategoryResource::collection($this->categories->all()),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/categories/form', ['category' => null]);
    }

    public function store(CategoryRequest $request): RedirectResponse
    {
        $this->categories->create($request->validated());

        Inertia::flash('success', 'Category created.');

        return redirect('/categories');
    }

    public function edit(Category $category): Response
    {
        return Inertia::render('admin/categories/form', [
            'category' => new CategoryResource($category),
        ]);
    }

    public function update(CategoryRequest $request, Category $category): RedirectResponse
    {
        $this->categories->update($category, $request->validated());

        Inertia::flash('success', 'Category updated.');

        return redirect('/categories');
    }

    public function destroy(Category $category): RedirectResponse
    {
        $this->categories->delete($category);

        Inertia::flash('success', 'Category deleted.');

        return redirect('/categories');
    }
}
