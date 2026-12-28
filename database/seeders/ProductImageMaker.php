<?php

namespace Database\Seeders;

use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ProductImageMaker
{
    private const LONG_SLEEVE = 'M166 96 Q200 140 234 96 L288 114 Q314 122 322 150 L350 380 L312 388 L284 214 L282 406 Q200 418 118 406 L116 214 L88 388 L50 380 L78 150 Q86 122 112 114 Z';

    private const SHAPES = [
        't-shirt' => 'M166 96 Q200 140 234 96 L288 116 Q312 124 322 146 L340 196 L298 222 L270 186 L272 404 Q200 416 128 404 L130 186 L102 222 L60 196 L78 146 Q88 124 112 116 Z',
        'jacket' => self::LONG_SLEEVE,
        'shirt' => self::LONG_SLEEVE,
        'sweater' => self::LONG_SLEEVE,
        'hoodie' => self::LONG_SLEEVE.' M146 110 Q140 44 200 38 Q260 44 254 110 Q230 92 200 94 Q170 92 146 110 Z',
        'pants' => 'M136 92 L264 92 L284 432 L214 432 L200 220 L186 432 L116 432 Z',
        'shorts' => 'M124 170 L276 170 L300 392 L214 404 L200 278 L186 404 L100 392 Z',
        'dress' => 'M168 74 L176 74 L180 130 L172 130 Z M232 74 L224 74 L220 130 L228 130 Z M164 128 Q200 142 236 128 L230 220 Q268 300 312 428 Q256 446 200 436 Q144 446 88 428 Q132 300 170 220 Z',
    ];

    private const DETAILS = [
        't-shirt' => '<path d="M163 100 Q200 152 237 100"/><path d="M64 184 L106 210 M336 184 L294 210 M130 392 Q200 404 270 392" stroke-dasharray="5 6"/>',
        'jacket' => '<path d="M166 96 L180 154 L200 126 L220 154 L234 96"/><path d="M200 126 V408"/><path d="M136 192 H180 V228 H136 Z M220 192 H264 V228 H220 Z M136 204 H180 M220 204 H264"/><circle cx="208" cy="176" r="3.5"/><circle cx="208" cy="236" r="3.5"/><circle cx="208" cy="296" r="3.5"/><circle cx="208" cy="356" r="3.5"/><path d="M118 178 Q200 192 282 178 M118 384 Q200 396 282 384 M54 360 L90 367 M346 360 L310 367" stroke-dasharray="5 6"/>',
        'shirt' => '<path d="M166 96 L174 140 L200 124 L226 140 L234 96"/><path d="M193 130 V410 M207 130 V410"/><circle cx="200" cy="160" r="3.5"/><circle cx="200" cy="206" r="3.5"/><circle cx="200" cy="252" r="3.5"/><circle cx="200" cy="298" r="3.5"/><circle cx="200" cy="344" r="3.5"/><path d="M140 178 H176 V214 L158 222 L140 214 Z"/><path d="M53 356 L91 363 M347 356 L309 363"/>',
        'sweater' => '<path d="M163 100 Q200 152 237 100"/><path d="M190 150 Q206 170 190 190 Q174 210 190 230 Q206 250 190 270 Q174 290 190 310 Q206 330 190 350 M210 150 Q194 170 210 190 Q226 210 210 230 Q194 250 210 270 Q226 290 210 310 Q194 330 210 350"/><path d="M118 382 Q200 394 282 382 M54 352 L90 359 M346 352 L310 359"/>',
        'hoodie' => '<path d="M168 104 Q200 66 232 104 Q216 118 200 122 Q184 118 168 104 Z" fill="{line}" fill-opacity="0.35" stroke="none"/><path d="M168 104 Q200 66 232 104"/><path d="M186 118 L182 176 M214 118 L218 176"/><circle cx="182" cy="180" r="3"/><circle cx="218" cy="180" r="3"/><path d="M148 300 H252 L268 372 H132 Z"/><path d="M118 384 Q200 396 282 384 M54 358 L90 365 M346 358 L310 365"/>',
        'pants' => '<path d="M136 116 H264 M152 92 V116 M248 92 V116"/><circle cx="204" cy="104" r="3.5"/><path d="M206 116 Q210 156 200 176"/><path d="M140 120 Q166 128 174 162 M260 120 Q234 128 226 162"/><path d="M160 140 L150 428 M240 140 L250 428" stroke-dasharray="5 6"/><path d="M117 418 H185 M215 418 H283"/>',
        'shorts' => '<path d="M124 196 H276"/><path d="M194 198 Q190 222 180 238 M206 198 Q210 222 220 238"/><path d="M131 204 Q150 226 141 262 M269 204 Q250 226 259 262"/><path d="M124 186 H276 M103 378 L187 390 M213 390 L297 378" stroke-dasharray="5 6"/>',
        'dress' => '<path d="M166 136 Q200 152 234 136"/><path d="M171 214 Q200 226 229 214 M169 230 Q200 242 231 230"/><path d="M200 222 Q186 210 184 222 Q186 234 200 222 Q214 210 216 222 Q214 234 200 222 Z"/><path d="M186 240 Q178 340 160 432 M214 240 Q222 340 240 432 M200 242 V436" opacity="0.5"/><path d="M94 418 Q148 432 200 424 Q252 432 306 418" stroke-dasharray="5 6"/>',
    ];

    private const COLORS = [
        'Black' => ['fill' => '#232323', 'line' => '#4a4a4a', 'top' => '#efe9e3', 'bottom' => '#ddd3c9'],
        'White' => ['fill' => '#fbfaf7', 'line' => '#b8b0a6', 'top' => '#dde6ea', 'bottom' => '#c7d3da'],
        'Navy' => ['fill' => '#1f2b47', 'line' => '#3d4d70', 'top' => '#e6ebf1', 'bottom' => '#cfd8e3'],
        'Denim' => ['fill' => '#46648c', 'line' => '#2c4466', 'top' => '#e8eef4', 'bottom' => '#d0dce8'],
        'Sand' => ['fill' => '#d9c4a5', 'line' => '#a68d69', 'top' => '#f1ebe3', 'bottom' => '#e2d6c6'],
        'Olive' => ['fill' => '#616d3d', 'line' => '#444d29', 'top' => '#edefe1', 'bottom' => '#d9dec6'],
        'Terracotta' => ['fill' => '#c0693f', 'line' => '#8c4527', 'top' => '#f7ece5', 'bottom' => '#edd5c7'],
        'Sage' => ['fill' => '#9fb092', 'line' => '#708364', 'top' => '#f0f3ec', 'bottom' => '#dce4d5'],
        'Cream' => ['fill' => '#f1e8d4', 'line' => '#bfae8b', 'top' => '#e3e7ea', 'bottom' => '#ccd4da'],
        'Burgundy' => ['fill' => '#6f2232', 'line' => '#4b1521', 'top' => '#f4e9eb', 'bottom' => '#e7d0d5'],
        'Sky' => ['fill' => '#92badf', 'line' => '#6189b3', 'top' => '#ecf3f9', 'bottom' => '#d4e3f0'],
        'Heather Gray' => ['fill' => '#a3a8b0', 'line' => '#6f747d', 'top' => '#f0f1f3', 'bottom' => '#dfe2e6'],
        'Mustard' => ['fill' => '#d6a21b', 'line' => '#9e760f', 'top' => '#f8f1de', 'bottom' => '#eee0ba'],
        'Coral' => ['fill' => '#f08070', 'line' => '#c25b4c', 'top' => '#fcede9', 'bottom' => '#f5d6cf'],
    ];

    public function make(string $productName, string $style, string $color): string
    {
        $colors = self::COLORS[$color];
        $shape = self::SHAPES[$style];
        $details = str_replace('{line}', $colors['line'], self::DETAILS[$style]);

        $svg = <<<SVG
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="800" height="1000">
            <defs>
                <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="{$colors['top']}"/>
                    <stop offset="1" stop-color="{$colors['bottom']}"/>
                </linearGradient>
                <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stop-color="#fff" stop-opacity="0.18"/>
                    <stop offset="0.45" stop-color="#fff" stop-opacity="0"/>
                    <stop offset="1" stop-color="#000" stop-opacity="0.16"/>
                </linearGradient>
                <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#000" flood-opacity="0.18"/>
                </filter>
                <filter id="blur">
                    <feGaussianBlur stdDeviation="8"/>
                </filter>
            </defs>
            <rect width="400" height="500" fill="url(#bg)"/>
            <circle cx="200" cy="240" r="165" fill="#fff" opacity="0.35"/>
            <ellipse cx="200" cy="458" rx="125" ry="12" fill="#000" opacity="0.12" filter="url(#blur)"/>
            <path d="{$shape}" fill="{$colors['fill']}" filter="url(#shadow)"/>
            <path d="{$shape}" fill="url(#shade)"/>
            <path d="{$shape}" fill="none" stroke="{$colors['line']}" stroke-width="2" stroke-linejoin="round" opacity="0.7"/>
            <g fill="none" stroke="{$colors['line']}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">{$details}</g>
        </svg>
        SVG;

        $path = 'products/seed/'.Str::slug($productName).'-'.Str::slug($color).'.svg';
        Storage::disk('public')->put($path, $svg);

        return Storage::url($path);
    }
}
