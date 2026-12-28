<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->resource->id,
            'category_id' => $this->resource->category_id,
            'name' => $this->resource->name,
            'description' => $this->resource->description,
            'base_price' => $this->resource->base_price,
            'is_active' => $this->resource->is_active,
            'created_at' => $this->resource->created_at,
            'category' => $this->whenLoaded('category', fn () => [
                'id' => $this->resource->category->id,
                'name' => $this->resource->category->name,
            ]),
            'primary_image' => $this->whenLoaded('primaryImage', fn () => new ProductImageResource($this->resource->primaryImage)),
            'images' => ProductImageResource::collection($this->whenLoaded('images')),
            'variants' => VariantResource::collection($this->whenLoaded('variants')),
            'variants_sum_stock_quantity' => $this->whenAggregated('variants', 'stock_quantity', 'sum'),
        ];
    }
}
