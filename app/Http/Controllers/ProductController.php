<?php

namespace App\Http\Controllers;

use App\Http\Resources\CategoryResource;
use App\Http\Resources\ProductResource;
use App\Services\CategoryService;
use App\Services\ProductService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function __construct(private ProductService $products) {}

    public function index(Request $request, CategoryService $categories): Response
    {
        $products = $this->products->paginateForStore($request->query('search'), $request->integer('category') ?: null);

        return Inertia::render('products/index', [
            'products' => ProductResource::collection($products),
            'categories' => CategoryResource::collection($categories->active()),
            'filters' => [
                'search' => $request->query('search', ''),
                'category' => $request->query('category', ''),
            ],
        ]);
    }

    public function show(int $id): Response
    {
        $product = $this->products->findForStore($id);

        return Inertia::render('products/show', [
            'product' => new ProductResource($product),
            'related' => ProductResource::collection($this->products->related($product, 4)),
        ]);
    }
}
