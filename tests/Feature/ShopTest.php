<?php

namespace Tests\Feature;

use App\Models\Order;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ShopTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_and_shop_pages_show_active_products(): void
    {
        $variant = ProductVariant::factory()->create();

        $this->get('/')->assertOk()->assertSee($variant->product->name);
        $this->get('/products')->assertOk()->assertSee($variant->product->name);
        $this->get("/products/{$variant->product_id}")->assertOk();
    }

    public function test_product_page_suggests_other_products_from_the_same_category(): void
    {
        $variant = ProductVariant::factory()->create();
        $sibling = Product::factory()->create(['category_id' => $variant->product->category_id]);
        Product::factory()->create();

        $this->get("/products/{$variant->product_id}")->assertInertia(fn (Assert $page) => $page
            ->component('products/show')
            ->has('related', 1)
            ->where('related.0.id', $sibling->id));
    }

    public function test_shop_list_includes_variants_for_color_swatches(): void
    {
        $variant = ProductVariant::factory()->create();

        $this->get('/products')->assertInertia(fn (Assert $page) => $page
            ->where('products.data.0.variants.0.color', $variant->color));
    }

    public function test_inactive_products_are_hidden(): void
    {
        $variant = ProductVariant::factory()->create();
        $variant->product->update(['is_active' => false]);

        $this->get("/products/{$variant->product_id}")->assertNotFound();
    }

    public function test_guest_cannot_use_cart(): void
    {
        $this->get('/cart')->assertRedirect('/login');
    }

    public function test_customer_can_add_to_cart(): void
    {
        $user = User::factory()->create();
        $variant = ProductVariant::factory()->create(['stock_quantity' => 5]);

        $this->actingAs($user)->post('/cart', ['variant_id' => $variant->id, 'quantity' => 2])->assertRedirect();
        $this->actingAs($user)->post('/cart', ['variant_id' => $variant->id, 'quantity' => 1])->assertRedirect();

        $this->assertDatabaseHas('cart_items', ['variant_id' => $variant->id, 'quantity' => 3]);
    }

    public function test_cannot_add_more_than_stock(): void
    {
        $user = User::factory()->create();
        $variant = ProductVariant::factory()->create(['stock_quantity' => 2]);

        $this->actingAs($user)->post('/cart', ['variant_id' => $variant->id, 'quantity' => 3])
            ->assertSessionHasErrors('quantity');

        $this->assertDatabaseCount('cart_items', 0);
    }

    public function test_customer_cannot_change_another_users_cart_item(): void
    {
        $owner = User::factory()->create();
        $variant = ProductVariant::factory()->create();
        $this->actingAs($owner)->post('/cart', ['variant_id' => $variant->id, 'quantity' => 1]);
        $itemId = $owner->cart->items()->first()->id;

        $this->actingAs(User::factory()->create())->delete("/cart/{$itemId}")->assertNotFound();

        $this->assertDatabaseHas('cart_items', ['id' => $itemId]);
    }

    public function test_checkout_creates_order_and_decrements_stock(): void
    {
        $user = User::factory()->create();
        $variant = ProductVariant::factory()->create(['stock_quantity' => 5]);
        $variant->product->update(['base_price' => 20]);

        $this->actingAs($user)->post('/cart', ['variant_id' => $variant->id, 'quantity' => 2]);

        $response = $this->actingAs($user)->post('/checkout', [
            'shipping_address' => '1 Test Street',
            'payment_method' => 'card',
        ]);

        $order = Order::first();
        $response->assertRedirect("/orders/{$order->id}");

        $this->assertSame('40.00', $order->total_amount);
        $this->assertSame(3, $variant->fresh()->stock_quantity);
        $this->assertSame('paid', $order->payment->payment_status);
        $this->assertDatabaseCount('cart_items', 0);

        $this->actingAs($user)->get("/orders/{$order->id}")->assertOk();
    }

    public function test_checkout_fails_when_stock_ran_out(): void
    {
        $user = User::factory()->create();
        $variant = ProductVariant::factory()->create(['stock_quantity' => 5]);
        $this->actingAs($user)->post('/cart', ['variant_id' => $variant->id, 'quantity' => 3]);
        $variant->update(['stock_quantity' => 1]);

        $this->actingAs($user)->post('/checkout', [
            'shipping_address' => '1 Test Street',
            'payment_method' => 'cash_on_delivery',
        ])->assertSessionHasErrors('cart');

        $this->assertDatabaseCount('orders', 0);
        $this->assertSame(1, $variant->fresh()->stock_quantity);
    }

    public function test_customer_cannot_see_another_users_order(): void
    {
        $user = User::factory()->create();
        $variant = ProductVariant::factory()->create();
        $this->actingAs($user)->post('/cart', ['variant_id' => $variant->id, 'quantity' => 1]);
        $this->actingAs($user)->post('/checkout', ['shipping_address' => 'x', 'payment_method' => 'cash_on_delivery']);

        $this->actingAs(User::factory()->create())->get('/orders/'.Order::first()->id)->assertNotFound();
    }
}
