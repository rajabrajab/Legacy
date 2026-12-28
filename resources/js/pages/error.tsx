import { Head } from '@inertiajs/react';
import { ButtonLink } from '@/components/button';

type ErrorPageProps = {
    status: number;
    message: string | null;
};

type ErrorCopy = {
    title: string;
    description: string;
};

const serverError: ErrorCopy = {
    title: 'Something went wrong',
    description: 'An error occurred on our end. Please try again in a moment.',
};

const clientError: ErrorCopy = {
    title: 'Something went wrong',
    description: "We couldn't complete your request.",
};

const copyByStatus: Partial<Record<number, ErrorCopy>> = {
    401: {
        title: 'Sign in required',
        description: 'Please sign in to continue.',
    },
    403: {
        title: 'Access denied',
        description: "You don't have permission to view this page.",
    },
    404: {
        title: 'Page not found',
        description: "Sorry, we couldn't find the page you're looking for.",
    },
    413: {
        title: 'File too large',
        description: 'The file you tried to upload is too large.',
    },
    429: {
        title: 'Too many requests',
        description: 'Please wait a moment and try again.',
    },
    500: serverError,
    503: {
        title: 'Be right back',
        description: "We're doing some maintenance. Please check back soon.",
    },
};

export default function ErrorPage({ status, message }: ErrorPageProps) {
    const copy =
        copyByStatus[status] ?? (status >= 500 ? serverError : clientError);

    return (
        <main className="flex min-h-screen animate-fade-up flex-col items-center justify-center p-6 text-center">
            <Head title={copy.title} />
            <img src="/logo.svg" alt="" className="h-12 w-12" />
            <p className="mt-8 font-display text-7xl font-semibold text-brand-200">
                {status}
            </p>
            <h1 className="mt-2 text-3xl font-semibold">{copy.title}</h1>
            <p className="mt-3 max-w-md text-stone-600">
                {message ?? copy.description}
            </p>
            <ButtonLink href="/" className="mt-8">
                Back to home
            </ButtonLink>
        </main>
    );
}
