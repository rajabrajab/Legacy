import { CircleAlert, CircleCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Alert({
    message,
    type = 'error',
}: {
    message?: string;
    type?: 'error' | 'success';
}) {
    if (!message) {
        return null;
    }

    const Icon = type === 'error' ? CircleAlert : CircleCheck;

    return (
        <div
            role="alert"
            className={cn(
                'mb-4 flex animate-fade-in items-start gap-3 rounded-xl px-4 py-3 text-sm ring-1 ring-inset',
                type === 'error'
                    ? 'bg-red-50 text-red-700 ring-red-600/15'
                    : 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
            )}
        >
            <Icon className="mt-0.5 size-4 shrink-0" />
            <p>{message}</p>
        </div>
    );
}
