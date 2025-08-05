import { Pagination } from '@/app/components/Pagination/Pagination';
import styles from '@/app/ui/ui.module.css';

export default function page() {
    return (
        <>
            <div className={styles.uiConts}>
                <h2 className={styles.uiTitle}>Pagination</h2>
                <Pagination />
            </div>
        </>
    );
}
