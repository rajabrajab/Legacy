<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AdminLogResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->resource->id,
            'action_type' => $this->resource->action_type,
            'target_table' => $this->resource->target_table,
            'target_id' => $this->resource->target_id,
            'details' => $this->resource->details,
            'created_at' => $this->resource->created_at,
            'admin' => $this->whenLoaded('admin', fn () => [
                'id' => $this->resource->admin->id,
                'full_name' => $this->resource->admin->full_name,
            ]),
        ];
    }
}
