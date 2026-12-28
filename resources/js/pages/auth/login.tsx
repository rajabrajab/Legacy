import { Head, Link, useForm } from '@inertiajs/react';
import { Lock, Mail } from 'lucide-react';
import type { FormEvent } from 'react';
import Alert from '@/components/alert';
import AuthCard from '@/components/auth-card';
import Button from '@/components/button';
import TextInput from '@/components/text-input';
import StoreLayout from '@/layouts/store-layout';

export default function Login() {
    const form = useForm({ email: '', password: '' });

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/login', { onFinish: () => form.reset('password') });
    }

    return (
        <StoreLayout>
            <Head title="Log in" />
            <AuthCard
                title="Welcome back"
                description="Log in to shop faster and follow your orders."
                footer={
                    <>
                        No account yet?{' '}
                        <Link
                            href="/register"
                            className="font-medium text-brand-700 hover:underline"
                        >
                            Create one
                        </Link>
                    </>
                }
            >
                <form onSubmit={submit} className="space-y-5">
                    <Alert message={form.errors.email} />
                    <TextInput
                        id="email"
                        type="email"
                        label="Email"
                        icon={Mail}
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.data.email}
                        onChange={(e) => form.setData('email', e.target.value)}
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
            </AuthCard>
        </StoreLayout>
    );
}
