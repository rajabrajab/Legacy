<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\User;
use App\Services\OrderService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminPanelTest extends TestCase
{
    use RefreshDatabase;

    private string $admin = 'http://admin.localhost';

    public function test_admin_pages_load(): void
    {
        $admin = User::factory()->admin()->create();
        $variant = ProductVariant::factory()->create();

        foreach (['/', '/categories', '/categories/create', '/products', '/products/create', "/products/{$variant->product_id}/edit", '/orders', '/users', '/logs'] as $path) {
            $this->actingAs($admin)->get($this->admin.$path)->assertOk();
        }
    }

    public function test_customer_cannot_open_admin_pages(): void
    {
        $this->actingAs(User::factory()->create())->get($this->admin.'/products')->assertForbidden();
    }

    public function test_admin_can_manage_categories_and_actions_are_logged(): void
    {
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)->post($this->admin.'/categories', ['name' => 'Shoes', 'is_active' => true])
            ->assertRedirect('/categories');

        $category = Category::where('name', 'Shoes')->firstOrFail();

        $this->actingAs($admin)->put($this->admin."/categories/{$category->id}", ['name' => 'Sneakers', 'is_active' => true]);
        $this->assertSame('Sneakers', $category->fresh()->name);

        $this->actingAs($admin)->delete($this->admin."/categories/{$category->id}");
        $this->assertModelMissing($category);

        $this->assertDatabaseCount('admin_logs', 3);
        $this->assertDatabaseHas('admin_logs', ['admin_id' => $admin->id, 'action_type' => 'delete', 'target_table' => 'categories']);
    }

    public function test_category_with_products_cannot_be_deleted(): void
    {
        $admin = User::factory()->admin()->create();
        $product = Product::factory()->create();

        $this->actingAs($admin)->delete($this->admin."/categories/{$product->category_id}")
            ->assertSessionHasErrors('category');

        $this->assertModelExists($product->category);
    }

    public function test_admin_can_create_product_and_variant(): void
    {
        $admin = User::factory()->admin()->create();
        $category = Category::factory()->create();

        $this->actingAs($admin)->post($this->admin.'/products', [
            'category_id' => $category->id,
            'name' => 'Cap',
            'base_price' => '12.50',
            'is_active' => true,
        ]);

        $product = Product::where('name', 'Cap')->firstOrFail();

        $this->actingAs($admin)->post($this->admin."/products/{$product->id}/variants", [
            'size' => 'M',
            'color' => 'Red',
            'stock_quantity' => 4,
        ])->assertRedirect();

        $this->assertDatabaseHas('product_variants', ['product_id' => $product->id, 'color' => 'Red', 'stock_quantity' => 4]);
    }

    public function test_cancelling_an_order_restocks_items(): void
    {
        $admin = User::factory()->admin()->create();
        $customer = User::factory()->create();
        $variant = ProductVariant::factory()->create(['stock_quantity' => 5]);

        $this->actingAs($customer)->post('/cart', ['variant_id' => $variant->id, 'quantity' => 2]);
        $order = app(OrderService::class)->place($customer, 'Street 1', 'cash_on_delivery');
        $this->assertSame(3, $variant->fresh()->stock_quantity);

        $this->actingAs($admin)->put($this->admin."/orders/{$order->id}", ['order_status' => 'cancelled'])
            ->assertRedirect();

        $this->assertSame('cancelled', $order->fresh()->order_status);
        $this->assertSame(5, $variant->fresh()->stock_quantity);
    }

    public function test_admin_cannot_deactivate_themselves(): void
    {
        $admin = User::factory()->admin()->create();
        $customer = User::factory()->create();

        $this->actingAs($admin)->put($this->admin."/users/{$admin->id}")->assertSessionHasErrors('user');
        $this->actingAs($admin)->put($this->admin."/users/{$customer->id}");

        $this->assertTrue($admin->fresh()->is_active);
        $this->assertFalse($customer->fresh()->is_active);
    }
}
