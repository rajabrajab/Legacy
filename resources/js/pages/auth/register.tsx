import { Head, Link, useForm } from '@inertiajs/react';
import { Lock, Mail, Phone, User } from 'lucide-react';
import type { FormEvent } from 'react';
import AuthCard from '@/components/auth-card';
import Button from '@/components/button';
import TextInput from '@/components/text-input';
import StoreLayout from '@/layouts/store-layout';

export default function Register() {
    const form = useForm({
        full_name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
    });

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/register', {
            onFinish: () => form.reset('password', 'password_confirmation'),
        });
    }

    return (
        <StoreLayout>
            <Head title="Register" />
            <AuthCard
                title="Create an account"
                description="It only takes a minute. Then you're ready to shop."
                footer={
                    <>
                        Already have an account?{' '}
                        <Link
                            href="/login"
                            className="font-medium text-brand-700 hover:underline"
                        >
                            Log in
                        </Link>
                    </>
                }
            >
                <form onSubmit={submit} className="space-y-5">
                    <TextInput
                        id="full_name"
                        label="Full name"
                        icon={User}
                        autoComplete="name"
                        value={form.data.full_name}
                        onChange={(e) =>
                            form.setData('full_name', e.target.value)
                        }
                        error={form.errors.full_name}
                        required
                    />
                    <TextInput
                        id="email"
                        type="email"
                        label="Email"
                        icon={Mail}
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.data.email}
                        onChange={(e) => form.setData('email', e.target.value)}
                        error={form.errors.email}
                        required
                    />
                    <TextInput
                        id="phone"
                        type="tel"
                        label="Phone (optional)"
                        icon={Phone}
                        autoComplete="tel"
                        value={form.data.phone}
                        onChange={(e) => form.setData('phone', e.target.value)}
                        error={form.errors.phone}
                    />
                    <div className="grid gap-5 sm:grid-cols-2">
                        <TextInput
                            id="password"
                            type="password"
                            label="Password"
                            icon={Lock}
                            autoComplete="new-password"
                            value={form.data.password}
                            onChange={(e) =>
                                form.setData('password', e.target.value)
                            }
                            error={form.errors.password}
                            required
                        />
                        <TextInput
                            id="password_confirmation"
                            type="password"
                            label="Confirm password"
                            icon={Lock}
                            autoComplete="new-password"
                            value={form.data.password_confirmation}
                            onChange={(e) =>
                                form.setData(
                                    'password_confirmation',
                                    e.target.value,
                                )
                            }
                            required
                        />
                    </div>
                    <Button
                        type="submit"
                        loading={form.processing}
                        className="w-full py-3"
                    >
                        Create account
                    </Button>
                </form>
            </AuthCard>
        </StoreLayout>
    );
}
