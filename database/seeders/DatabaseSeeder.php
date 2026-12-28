<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->admin()->create([
            'full_name' => 'Admin',
            'email' => 'admin@example.com',
        ]);

        User::factory()->create([
            'full_name' => 'Test Customer',
            'email' => 'customer@example.com',
        ]);

        $categories = [
            'Kids' => 'Comfy clothes made for play.',
            'Men' => 'Everyday essentials, sharp and simple.',
            'Women' => 'Soft fabrics and easy shapes.',
        ];

        $products = [
            ['category' => 'Kids', 'name' => 'Cotton Shorts', 'style' => 'shorts', 'price' => 19.99, 'colors' => ['Coral', 'Navy'], 'description' => 'Soft cotton shorts with an elastic waist, ready for long summer days.'],
            ['category' => 'Kids', 'name' => 'Hoodie', 'style' => 'hoodie', 'price' => 34.99, 'colors' => ['Mustard', 'Heather Gray'], 'description' => 'A cosy fleece hoodie with a roomy front pocket and soft drawstrings.'],
            ['category' => 'Men', 'name' => 'Chino Pants', 'style' => 'pants', 'price' => 49.99, 'colors' => ['Sand', 'Olive'], 'description' => 'Smart cotton chinos with a straight leg that work for the office and the weekend.'],
            ['category' => 'Men', 'name' => 'Denim Jacket', 'style' => 'jacket', 'price' => 79.99, 'colors' => ['Denim', 'Black'], 'description' => 'A classic denim jacket with chest pockets that only gets better with time.'],
            ['category' => 'Men', 'name' => 'Classic T-Shirt', 'style' => 't-shirt', 'price' => 24.99, 'colors' => ['Navy', 'White'], 'description' => 'A heavyweight cotton tee with a relaxed fit and a clean crew neck.'],
            ['category' => 'Women', 'name' => 'Knit Sweater', 'style' => 'sweater', 'price' => 59.99, 'colors' => ['Burgundy', 'Cream'], 'description' => 'A warm cable-knit sweater with ribbed cuffs for cold mornings.'],
            ['category' => 'Women', 'name' => 'Linen Shirt', 'style' => 'shirt', 'price' => 44.99, 'colors' => ['Sky', 'White'], 'description' => 'A breathable linen shirt that keeps you cool and looks sharp all day.'],
            ['category' => 'Women', 'name' => 'Summer Dress', 'style' => 'dress', 'price' => 54.99, 'colors' => ['Terracotta', 'Sage'], 'description' => 'A light, flowing dress with a tie waist, made for sunny afternoons.'],
        ];

        Storage::disk('public')->deleteDirectory('products/seed');

        $images = new ProductImageMaker;

        $created = [];

        foreach ($categories as $name => $description) {
            $created[$name] = Category::create(['name' => $name, 'description' => $description]);
        }

        foreach ($products as $item) {
            $product = $created[$item['category']]->products()->create([
                'name' => $item['name'],
                'description' => $item['description'],
                'base_price' => $item['price'],
            ]);

            foreach ($item['colors'] as $index => $color) {
                $product->images()->create([
                    'image_url' => $images->make($item['name'], $item['style'], $color),
                    'is_primary' => $index === 0,
                ]);

                foreach (['S', 'M', 'L'] as $size) {
                    $product->variants()->create([
                        'size' => $size,
                        'color' => $color,
                        'stock_quantity' => fake()->numberBetween(0, 20),
                    ]);
                }
            }
        }
    }
}
