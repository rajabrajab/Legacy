<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PaymentResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->resource->id,
            'payment_method' => $this->resource->payment_method,
            'payment_status' => $this->resource->payment_status,
            'transaction_id' => $this->resource->transaction_id,
            'payment_date' => $this->resource->payment_date,
        ];
    }
}
