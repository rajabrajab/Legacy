<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ProductRequest;
use App\Http\Resources\CategoryResource;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use App\Services\CategoryService;
use App\Services\ProductService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function __construct(private ProductService $products, private CategoryService $categories) {}

    public function index(Request $request): Response
    {
        return Inertia::render('admin/products/index', [
            'products' => ProductResource::collection($this->products->paginateForAdmin($request->query('search'))),
            'search' => $request->query('search', ''),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/products/create', [
            'categories' => CategoryResource::collection($this->categories->all()),
        ]);
    }

    public function store(ProductRequest $request): RedirectResponse
    {
        $product = $this->products->create($request->validated());

        Inertia::flash('success', 'Product created. Now add its sizes, colors and images.');

        return redirect("/products/{$product->id}/edit");
    }

    public function edit(Product $product): Response
    {
        return Inertia::render('admin/products/edit', [
            'product' => new ProductResource($product->load(['images', 'variants'])),
            'categories' => CategoryResource::collection($this->categories->all()),
        ]);
    }

    public function update(ProductRequest $request, Product $product): RedirectResponse
    {
        $this->products->update($product, $request->validated());

        Inertia::flash('success', 'Product updated.');

        return back();
    }

    public function destroy(Product $product): RedirectResponse
    {
        $this->products->delete($product);

        Inertia::flash('success', 'Product deleted.');

        return redirect('/products');
    }
}
