<?php

namespace App\Http\Controllers;

use App\Http\Resources\CategoryResource;
use App\Http\Resources\ProductResource;
use App\Services\CategoryService;
use App\Services\ProductService;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(ProductService $products, CategoryService $categories): Response
    {
        return Inertia::render('home', [
            'products' => ProductResource::collection($products->latest(8)),
            'categories' => CategoryResource::collection($categories->active()),
        ]);
    }
}
