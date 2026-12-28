<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class OrderResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->resource->id,
            'total_amount' => $this->resource->total_amount,
            'shipping_address' => $this->resource->shipping_address,
            'order_status' => $this->resource->order_status,
            'order_date' => $this->resource->order_date,
            'user' => new UserResource($this->whenLoaded('user')),
            'items' => OrderItemResource::collection($this->whenLoaded('items')),
            'payment' => $this->whenLoaded('payment', fn () => new PaymentResource($this->resource->payment)),
        ];
    }
}
