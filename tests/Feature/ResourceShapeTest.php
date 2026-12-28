<?php

namespace Tests\Feature;

use App\Models\ProductVariant;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ResourceShapeTest extends TestCase
{
    use RefreshDatabase;

    public function test_product_list_is_paginated_with_meta_links(): void
    {
        $variant = ProductVariant::factory()->create();

        $this->get('/products')->assertInertia(fn (Assert $page) => $page
            ->component('products/index')
            ->has('products.meta.links')
            ->where('products.meta.total', 1)
            ->has('products.data.0', fn (Assert $product) => $product
                ->where('id', $variant->product_id)
                ->where('category.id', $variant->product->category_id)
                ->where('primary_image', null)
                ->etc()));
    }

    public function test_single_product_is_not_wrapped_and_has_variants(): void
    {
        $variant = ProductVariant::factory()->create();

        $this->get("/products/{$variant->product_id}")->assertInertia(fn (Assert $page) => $page
            ->where('product.id', $variant->product_id)
            ->where('product.variants.0.id', $variant->id)
            ->missing('product.data'));
    }

    public function test_admin_user_list_never_exposes_passwords(): void
    {
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)->get('http://admin.localhost/users')->assertInertia(fn (Assert $page) => $page
            ->has('users.data.0', fn (Assert $user) => $user
                ->missing('password')
                ->missing('address')
                ->has('orders_count')
                ->etc()));
    }
}
