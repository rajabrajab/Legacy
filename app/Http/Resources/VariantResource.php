<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class VariantResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->resource->id,
            'product_id' => $this->resource->product_id,
            'size' => $this->resource->size,
            'color' => $this->resource->color,
            'stock_quantity' => $this->resource->stock_quantity,
            'product' => new ProductResource($this->whenLoaded('product')),
        ];
    }
}
