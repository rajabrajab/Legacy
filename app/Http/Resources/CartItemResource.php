<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CartItemResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->resource->id,
            'variant_id' => $this->resource->variant_id,
            'quantity' => $this->resource->quantity,
            'variant' => new VariantResource($this->whenLoaded('variant')),
        ];
    }
}
