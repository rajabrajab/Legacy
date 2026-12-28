import { Head, router, usePage } from '@inertiajs/react';
import { Users as UsersIcon } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import Alert from '@/components/alert';
import Avatar from '@/components/avatar';
import Badge from '@/components/badge';
import Button from '@/components/button';
import EmptyState from '@/components/empty-state';
import { SearchInput } from '@/components/form-fields';
import Pagination from '@/components/pagination';
import Table from '@/components/table';
import AdminLayout from '@/layouts/admin-layout';
import type { Customer, Paginated } from '@/types/models';

type UsersProps = {
    users: Paginated<Customer>;
    search: string;
};

export default function Users({ users, search }: UsersProps) {
    const { errors } = usePage().props as { errors: Record<string, string> };
    const [query, setQuery] = useState(search);

    function submit(event: FormEvent) {
        event.preventDefault();
        router.get('/users', { search: query }, { preserveState: true });
    }

    return (
        <AdminLayout title="Users">
            <Head title="Users" />
            <Alert message={errors.user} />
            <form onSubmit={submit} className="mb-6 flex gap-2">
                <SearchInput
                    value={query}
                    onChange={setQuery}
                    placeholder="Search name or email"
                />
                <Button type="submit" variant="secondary">
                    Search
                </Button>
            </form>

            {users.data.length === 0 ? (
                <EmptyState
                    icon={UsersIcon}
                    title="No users found"
                    description="Try a different name or email."
                />
            ) : (
                <Table headers={['User', 'Role', 'Orders', 'Status', '']}>
                    {users.data.map((user) => (
                        <tr key={user.id}>
                            <td>
                                <div className="flex items-center gap-3">
                                    <Avatar
                                        name={user.full_name}
                                        className="size-9"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium">
                                            {user.full_name}
                                        </p>
                                        <p className="truncate text-xs text-stone-500">
                                            {user.email}
                                        </p>
                                    </div>
                                </div>
                            </td>
                            <td>
                                <Badge value={user.role} />
                            </td>
                            <td className="tabular-nums">
                                {user.orders_count}
                            </td>
                            <td>
                                <Badge
                                    value={
                                        user.is_active ? 'active' : 'inactive'
                                    }
                                />
                            </td>
                            <td className="text-right">
                                <Button
                                    variant={
                                        user.is_active ? 'secondary' : 'primary'
                                    }
                                    onClick={() =>
                                        router.put(
                                            `/users/${user.id}`,
                                            {},
                                            { preserveScroll: true },
                                        )
                                    }
                                    className="px-4 py-2 text-xs"
                                >
                                    {user.is_active ? 'Deactivate' : 'Activate'}
                                </Button>
                            </td>
                        </tr>
                    ))}
                </Table>
            )}
            <Pagination links={users.meta.links} />
        </AdminLayout>
    );
}
