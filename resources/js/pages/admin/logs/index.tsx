import { Head } from '@inertiajs/react';
import { History } from 'lucide-react';
import Avatar from '@/components/avatar';
import Badge from '@/components/badge';
import EmptyState from '@/components/empty-state';
import Pagination from '@/components/pagination';
import Table from '@/components/table';
import AdminLayout from '@/layouts/admin-layout';
import { formatDate } from '@/lib/utils';
import type { AdminLog, Paginated } from '@/types/models';

export default function Logs({ logs }: { logs: Paginated<AdminLog> }) {
    return (
        <AdminLayout title="Activity log">
            <Head title="Activity log" />
            {logs.data.length === 0 ? (
                <EmptyState
                    icon={History}
                    title="No activity yet"
                    description="Changes made in the admin panel will be listed here."
                />
            ) : (
                <Table
                    headers={['Date', 'Admin', 'Action', 'Record', 'Details']}
                >
                    {logs.data.map((log) => (
                        <tr key={log.id}>
                            <td className="whitespace-nowrap text-stone-500">
                                {formatDate(log.created_at)}
                            </td>
                            <td>
                                {log.admin && (
                                    <div className="flex items-center gap-2.5">
                                        <Avatar name={log.admin.full_name} />
                                        {log.admin.full_name}
                                    </div>
                                )}
                            </td>
                            <td>
                                <Badge value={log.action_type} />
                            </td>
                            <td className="font-mono text-xs text-stone-500">
                                {log.target_table} #{log.target_id}
                            </td>
                            <td>{log.details}</td>
                        </tr>
                    ))}
                </Table>
            )}
            <Pagination links={logs.meta.links} />
        </AdminLayout>
    );
}
