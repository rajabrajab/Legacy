<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ProductVariantRequest;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Services\ProductService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

class ProductVariantController extends Controller
{
    public function __construct(private ProductService $products) {}

    public function store(ProductVariantRequest $request, Product $product): RedirectResponse
    {
        $this->products->addVariant($product, $request->validated());

        Inertia::flash('success', 'Variant added.');

        return back();
    }

    public function update(ProductVariantRequest $request, ProductVariant $variant): RedirectResponse
    {
        $this->products->updateVariant($variant, $request->validated());

        Inertia::flash('success', 'Variant updated.');

        return back();
    }

    public function destroy(ProductVariant $variant): RedirectResponse
    {
        $this->products->deleteVariant($variant);

        Inertia::flash('success', 'Variant deleted.');

        return back();
    }
}
