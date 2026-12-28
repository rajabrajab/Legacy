export type Category = {
    id: number;
    name: string;
    description: string | null;
    is_active: boolean;
    products_count?: number;
};

export type ProductImage = {
    id: number;
    product_id: number;
    image_url: string;
    is_primary: boolean;
};

export type Variant = {
    id: number;
    product_id: number;
    size: string;
    color: string;
    stock_quantity: number;
    product?: Product;
};

export type Product = {
    id: number;
    category_id: number;
    name: string;
    description: string | null;
    base_price: string;
    is_active: boolean;
    created_at: string;
    category?: Pick<Category, 'id' | 'name'>;
    primary_image?: ProductImage | null;
    images?: ProductImage[];
    variants?: Variant[];
    variants_sum_stock_quantity?: number | null;
};

export type CartItem = {
    id: number;
    variant_id: number;
    quantity: number;
    variant: Variant & { product: Product };
};

export type Payment = {
    id: number;
    payment_method: 'cash_on_delivery' | 'card';
    payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
    transaction_id: string | null;
    payment_date: string | null;
};

export type OrderItem = {
    id: number;
    quantity: number;
    unit_price: string;
    variant: Variant & { product: Product };
};

export type Order = {
    id: number;
    total_amount: string;
    shipping_address: string;
    order_status: string;
    order_date: string;
    user?: { id: number; full_name: string; email?: string; phone?: string };
    items?: OrderItem[];
    payment?: Payment | null;
};

export type Customer = {
    id: number;
    full_name: string;
    email: string;
    phone: string | null;
    role: 'customer' | 'admin';
    is_active: boolean;
    orders_count: number;
};

export type AdminLog = {
    id: number;
    action_type: string;
    target_table: string;
    target_id: number | null;
    details: string | null;
    created_at: string;
    admin: { id: number; full_name: string } | null;
};

export type PageLink = { url: string | null; label: string; active: boolean };

export type Paginated<T> = {
    data: T[];
    meta: {
        links: PageLink[];
        current_page: number;
        last_page: number;
        total: number;
    };
};
