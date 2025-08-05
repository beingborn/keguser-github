'use client';

import styles from '@/app/components/ProductListFilter/ProductListFilter.module.css';

export default function ProductListFilter({ left, right }) {
    return (
        <div className={styles.Filter}>
            <div className={styles.FilterLeft}>{left}</div>
            <div className={styles.FilterRight}>{right}</div>
        </div>
    );
}
