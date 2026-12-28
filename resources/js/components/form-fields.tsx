import { Search } from 'lucide-react';
import type {
    InputHTMLAttributes,
    ReactNode,
    SelectHTMLAttributes,
    TextareaHTMLAttributes,
} from 'react';
import { cn } from '@/lib/utils';

const fieldClass =
    'w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-base shadow-xs transition placeholder:text-stone-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100 focus:outline-none sm:text-sm';

const invalidClass = 'border-red-400 focus:border-red-500 focus:ring-red-100';

type FieldProps = {
    label: string;
    error?: string;
};

function Field({
    id,
    label,
    error,
    children,
}: FieldProps & { id?: string; children: ReactNode }) {
    return (
        <div>
            <label
                htmlFor={id}
                className="mb-1.5 block text-sm font-medium text-stone-700"
            >
                {label}
            </label>
            {children}
            {error && (
                <p className="mt-1.5 animate-fade-in text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}

export function TextArea({
    label,
    error,
    id,
    ...props
}: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
    return (
        <Field id={id} label={label} error={error}>
            <textarea
                id={id}
                rows={4}
                aria-invalid={error ? true : undefined}
                className={cn(fieldClass, error && invalidClass)}
                {...props}
            />
        </Field>
    );
}

export function SelectInput({
    label,
    error,
    id,
    children,
    ...props
}: FieldProps & SelectHTMLAttributes<HTMLSelectElement>) {
    return (
        <Field id={id} label={label} error={error}>
            <select
                id={id}
                aria-invalid={error ? true : undefined}
                className={cn(fieldClass, error && invalidClass)}
                {...props}
            >
                {children}
            </select>
        </Field>
    );
}

export function Checkbox({
    label,
    id,
    ...props
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
    return (
        <label htmlFor={id} className="flex items-center gap-2.5 text-sm">
            <input
                id={id}
                type="checkbox"
                className="size-4 rounded accent-brand-600"
                {...props}
            />
            {label}
        </label>
    );
}

export function SearchInput({
    value,
    onChange,
    placeholder,
}: {
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
}) {
    return (
        <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-stone-400" />
            <input
                type="search"
                aria-label={placeholder}
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={cn(fieldClass, 'pl-10')}
            />
        </div>
    );
}

export { Field, fieldClass, invalidClass };
