export type User = {
    id: number;
    full_name: string;
    email: string;
    role: 'customer' | 'admin';
};

export type Auth = {
    user: User | null;
};
