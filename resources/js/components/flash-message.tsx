import { usePage } from '@inertiajs/react';
import { CircleAlert, CircleCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export default function FlashMessage() {
    const { flash } = usePage();
    const message = flash.success ?? flash.error;
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (!message) {
            return;
        }

        setVisible(true);
        const timer = setTimeout(() => setVisible(false), 4000);

        return () => clearTimeout(timer);
    }, [flash, message]);

    if (!visible || !message) {
        return null;
    }

    const Icon = flash.success ? CircleCheck : CircleAlert;

    return (
        <div
            role="status"
            className="fixed top-20 right-4 z-50 flex max-w-sm animate-slide-in-right items-center gap-3 rounded-2xl bg-white py-3 pr-3 pl-4 text-sm shadow-xl ring-1 ring-stone-200"
        >
            <span
                className={cn(
                    'flex size-8 shrink-0 items-center justify-center rounded-full',
                    flash.success
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-red-50 text-red-600',
                )}
            >
                <Icon className="size-4" />
            </span>
            <p className="font-medium text-stone-800">{message}</p>
            <button
                type="button"
                aria-label="Close message"
                onClick={() => setVisible(false)}
                className="ml-1 rounded-full p-1.5 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
            >
                <X className="size-4" />
            </button>
        </div>
    );
}
