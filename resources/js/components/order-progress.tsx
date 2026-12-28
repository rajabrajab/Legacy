import { ClipboardCheck, House, Package, Truck } from 'lucide-react';
import Alert from '@/components/alert';
import { cn } from '@/lib/utils';

const steps = [
    { status: 'pending', label: 'Order placed', icon: ClipboardCheck },
    { status: 'processing', label: 'Processing', icon: Package },
    { status: 'shipped', label: 'Shipped', icon: Truck },
    { status: 'delivered', label: 'Delivered', icon: House },
];

export default function OrderProgress({ status }: { status: string }) {
    if (status === 'cancelled') {
        return <Alert message="This order was cancelled." />;
    }

    const current = steps.findIndex((step) => step.status === status);

    return (
        <ol className="grid animate-fade-up grid-cols-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            {steps.map(({ status: step, label, icon: Icon }, index) => (
                <li
                    key={step}
                    className="relative flex flex-col items-center text-center"
                >
                    {index > 0 && (
                        <span
                            className={cn(
                                'absolute top-5 right-1/2 h-0.5 w-full',
                                index <= current
                                    ? 'bg-brand-500'
                                    : 'bg-stone-200',
                            )}
                        />
                    )}
                    <span
                        className={cn(
                            'relative flex size-10 items-center justify-center rounded-full transition',
                            index <= current
                                ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                                : 'bg-stone-100 text-stone-400',
                        )}
                    >
                        <Icon className="size-5" />
                    </span>
                    <span
                        className={cn(
                            'mt-2 text-xs font-medium sm:text-sm',
                            index <= current
                                ? 'text-stone-900'
                                : 'text-stone-400',
                        )}
                    >
                        {label}
                    </span>
                </li>
            ))}
        </ol>
    );
}
