<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ProductImageRequest;
use App\Models\Product;
use App\Models\ProductImage;
use App\Services\ProductService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

class ProductImageController extends Controller
{
    public function __construct(private ProductService $products) {}

    public function store(ProductImageRequest $request, Product $product): RedirectResponse
    {
        $this->products->addImage($product, $request->file('image'));

        Inertia::flash('success', 'Image uploaded.');

        return back();
    }

    public function update(ProductImage $image): RedirectResponse
    {
        $this->products->setPrimaryImage($image);

        return back();
    }

    public function destroy(ProductImage $image): RedirectResponse
    {
        $this->products->deleteImage($image);

        Inertia::flash('success', 'Image deleted.');

        return back();
    }
}
