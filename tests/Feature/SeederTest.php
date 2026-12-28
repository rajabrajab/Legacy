<?php

namespace Tests\Feature;

use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class SeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_every_seeded_product_has_a_primary_image_on_disk(): void
    {
        Storage::fake('public');

        $this->seed();

        $this->assertSame(16, ProductImage::count());

        foreach (Product::with('images')->get() as $product) {
            $this->assertCount(2, $product->images);
            $this->assertCount(1, $product->images->where('is_primary', true));

            foreach ($product->images as $image) {
                Storage::disk('public')->assertExists(str_replace('/storage/', '', $image->image_url));
            }
        }
    }
}
