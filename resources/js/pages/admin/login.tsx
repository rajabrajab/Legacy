import { Head, useForm, usePage } from '@inertiajs/react';
import { Lock, Mail } from 'lucide-react';
import type { FormEvent } from 'react';
import Alert from '@/components/alert';
import Button from '@/components/button';
import TextInput from '@/components/text-input';

export default function AdminLogin() {
    const { name } = usePage().props;
    const form = useForm({ email: '', password: '' });

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/login', { onFinish: () => form.reset('password') });
    }

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-stone-950 px-4 py-12">
            <Head title="Admin log in" />
            <div className="pointer-events-none absolute top-1/4 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-3xl" />
            <div className="relative w-full max-w-md animate-fade-up">
                <div className="mb-8 flex flex-col items-center text-center">
                    <img
                        src="/logo.svg"
                        alt=""
                        className="size-14 rounded-2xl shadow-lg"
                    />
                    <h1 className="mt-5 text-3xl font-semibold text-white">
                        {name} Admin
                    </h1>
                    <p className="mt-2 text-sm text-stone-400">
                        Sign in to manage your store.
                    </p>
                </div>
                <div className="rounded-3xl bg-white p-8 shadow-2xl">
                    <form onSubmit={submit} className="space-y-5">
                        <Alert message={form.errors.email} />
                        <TextInput
                            id="email"
                            type="email"
                            label="Email"
                            icon={Mail}
                            autoComplete="email"
                            value={form.data.email}
                            onChange={(e) =>
                                form.setData('email', e.target.value)
                            }
                            required
                        />
                        <TextInput
                            id="password"
                            type="password"
                            label="Password"
                            icon={Lock}
                            autoComplete="current-password"
                            value={form.data.password}
                            onChange={(e) =>
                                form.setData('password', e.target.value)
                            }
                            error={form.errors.password}
                            required
                        />
                        <Button
                            type="submit"
                            loading={form.processing}
                            className="w-full py-3"
                        >
                            Log in
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
