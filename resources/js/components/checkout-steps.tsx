import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const steps = ['Cart', 'Checkout', 'Done'];

export default function CheckoutSteps({ current }: { current: number }) {
    return (
        <ol className="mb-8 flex items-center gap-2 text-sm sm:gap-3">
            {steps.map((step, index) => (
                <li key={step} className="flex items-center gap-2 sm:gap-3">
                    <span
                        className={cn(
                            'flex size-7 items-center justify-center rounded-full text-xs font-semibold',
                            index < current && 'bg-brand-600 text-white',
                            index === current && 'bg-stone-900 text-white',
                            index > current && 'bg-stone-200 text-stone-500',
                        )}
                    >
                        {index < current ? (
                            <Check className="size-3.5" />
                        ) : (
                            index + 1
                        )}
                    </span>
                    <span
                        className={
                            index <= current
                                ? 'font-medium text-stone-900'
                                : 'text-stone-400'
                        }
                    >
                        {step}
                    </span>
                    {index < steps.length - 1 && (
                        <span className="h-px w-6 bg-stone-300 sm:w-12" />
                    )}
                </li>
            ))}
        </ol>
    );
}
