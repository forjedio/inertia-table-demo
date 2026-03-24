import { InertiaTable } from '@forjedio/inertia-table-react';
import DemoLayout from '@/Layouts/DemoLayout';

export default function Pagination({ simpleCompanies, fullCompanies }) {
    return (
        <DemoLayout
            title="Pagination"
            description="Comparing simplePaginate() and paginate(). Simple pagination skips the COUNT query for better performance. Full pagination includes total count and first/last buttons."
        >
            <div className="space-y-10">
                <section>
                    <div className="mb-4">
                        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                            simplePaginate()
                        </h2>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            No COUNT query. Shows "Showing X to Y results" without a total. Only Previous/Next buttons.
                        </p>
                    </div>
                    <InertiaTable tableData={simpleCompanies} />
                </section>

                <section>
                    <div className="mb-4">
                        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                            paginate()
                        </h2>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Includes total count. Shows "Showing X to Y of Z results" with First/Last buttons.
                        </p>
                    </div>
                    <InertiaTable tableData={fullCompanies} />
                </section>
            </div>
        </DemoLayout>
    );
}
