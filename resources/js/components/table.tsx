import type { ReactNode } from 'react';

export default function Table({
    headers,
    children,
}: {
    headers: string[];
    children: ReactNode;
}) {
    return (
        <div className="animate-fade-up overflow-x-auto rounded-2xl border border-stone-200/80 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
                <thead className="border-b border-stone-200 bg-stone-50/80 text-xs tracking-wider text-stone-500 uppercase">
                    <tr>
                        {headers.map((header, index) => (
                            <th
                                key={`${header}-${index}`}
                                className="px-5 py-3.5 font-semibold"
                            >
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 [&_td]:px-5 [&_td]:py-3.5 [&_tr]:transition [&_tr:hover]:bg-stone-50/70">
                    {children}
                </tbody>
            </table>
        </div>
    );
}
