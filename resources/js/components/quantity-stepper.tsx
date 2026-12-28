import { Minus, Plus } from 'lucide-react';

type QuantityStepperProps = {
    value: number;
    onChange: (value: number) => void;
    max?: number;
};

const button =
    'flex size-10 items-center justify-center rounded-full text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 disabled:pointer-events-none disabled:opacity-30';

export default function QuantityStepper({
    value,
    onChange,
    max,
}: QuantityStepperProps) {
    return (
        <div className="inline-flex items-center rounded-full border border-stone-300 bg-white p-0.5">
            <button
                type="button"
                aria-label="Decrease quantity"
                disabled={value <= 1}
                onClick={() => onChange(value - 1)}
                className={button}
            >
                <Minus className="size-4" />
            </button>
            <span className="w-8 text-center text-sm font-semibold tabular-nums">
                {value}
            </span>
            <button
                type="button"
                aria-label="Increase quantity"
                disabled={max !== undefined && value >= max}
                onClick={() => onChange(value + 1)}
                className={button}
            >
                <Plus className="size-4" />
            </button>
        </div>
    );
}
