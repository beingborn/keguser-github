'use client';

import styles from '@/app/components/Filter/Filter.module.css';

export default function Filter({ left, right }) {
    return (
        <div className={styles.Filter}>
            <div className={styles.FilterLeft}>{left}</div>
            <div className={styles.FilterRight}>{right}</div>
        </div>
    );
}
