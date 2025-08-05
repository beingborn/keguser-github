import clsx from 'clsx';
import styles from '@/app/components/InfoList/InfoList.module.css';

export function InfoList({ children, type, variant = 'default', gap = 0.8 }) {
    return (
        <ul style={{ '--gap': gap + 'rem' }} className={clsx(styles.InfoList, styles[type], styles[variant])}>
            {children}
        </ul>
    );
}

export function InfoItem({ children }) {
    return <li className={styles.InfoItem}>{children}</li>;
}
