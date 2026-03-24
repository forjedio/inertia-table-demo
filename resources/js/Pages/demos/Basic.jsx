import { InertiaTable } from '@forjedio/inertia-table-react';
import DemoLayout from '@/Layouts/DemoLayout';

export default function Basic({ companies }) {
    return (
        <DemoLayout
            title="Basic Table"
            description="A simple table with sorting, searching, and pagination. No customisation - just the default UI rendered from a PHP table class."
        >
            <InertiaTable tableData={companies} />
        </DemoLayout>
    );
}
