import type { Auth } from '@/types/auth';

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        flashDataType: {
            success?: string;
            error?: string;
        };
        sharedPageProps: {
            name: string;
            auth: Auth;
            cartCount: number;
            [key: string]: unknown;
        };
    }
}
