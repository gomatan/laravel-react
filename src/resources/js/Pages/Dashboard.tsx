import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import DangerButton from '@/Components/DangerButton';
import styles from './Dashboard.module.scss';

export default function Dashboard() {
    return (
        <AuthenticatedLayout
            header={
                <h2 className={styles.headerTitle}>
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className={styles.page}>
                <div className={styles.container}>
                    <div className={styles.card}>
                        <div className={styles.content}>
                            You're logged in!
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
