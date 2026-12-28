import type { LucideIcon } from 'lucide-react';
import { Eye, EyeOff } from 'lucide-react';
import type { InputHTMLAttributes } from 'react';
import { useState } from 'react';
import { Field, fieldClass, invalidClass } from '@/components/form-fields';
import { cn } from '@/lib/utils';

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    error?: string;
    icon?: LucideIcon;
};

export default function TextInput({
    label,
    error,
    id,
    icon: Icon,
    type = 'text',
    className,
    ...props
}: TextInputProps) {
    const [visible, setVisible] = useState(false);
    const isPassword = type === 'password';

    return (
        <Field id={id} label={label} error={error}>
            <div className="relative">
                {Icon && (
                    <Icon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-stone-400" />
                )}
                <input
                    id={id}
                    type={isPassword && visible ? 'text' : type}
                    aria-invalid={error ? true : undefined}
                    className={cn(
                        fieldClass,
                        Icon && 'pl-10',
                        isPassword && 'pr-11',
                        error && invalidClass,
                        className,
                    )}
                    {...props}
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setVisible(!visible)}
                        aria-label={visible ? 'Hide password' : 'Show password'}
                        className="absolute top-1/2 right-1.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-stone-400 transition hover:text-stone-700"
                    >
                        {visible ? (
                            <EyeOff className="size-4" />
                        ) : (
                            <Eye className="size-4" />
                        )}
                    </button>
                )}
            </div>
        </Field>
    );
}
