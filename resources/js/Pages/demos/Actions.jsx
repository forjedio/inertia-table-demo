import { InertiaTable } from '@forjedio/inertia-table-react';
import { Bell } from 'lucide-react';
import DemoLayout from '@/Layouts/DemoLayout';

export default function Actions({ companies }) {
    return (
        <DemoLayout
            title="Actions Column"
            description="An actions column defined in PHP with ActionsColumn::make(), rendered using the actions prop. Hidden Column::data('id') passes the ID without displaying it."
        >
            <InertiaTable
                tableData={companies}
                actions={(row) => (
                    <button
                        onClick={() => alert(`ID: ${row.id}`)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 hover:text-gray-800 dark:border-gray-600 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200 transition-colors"
                    >
                        <Bell className="h-3.5 w-3.5" />
                        Alert
                    </button>
                )}
            />
        </DemoLayout>
    );
}
