import clsx from 'clsx';
import styles from '@/app/components/Badge/Badge.module.css';

export default function Badge({ label, position = 'top-right', offset, variant = 'secondary' }) {
    const inlineStyle = position && offset ? { '--offset': `${offset}rem` } : null;

    return (
        <span style={inlineStyle} className={clsx(styles.Badge, styles[variant], position && styles[position])}>
            {label}
        </span>
    );
}

export function DdayBadge({ date, daysRemain }) {
    const isDday = daysRemain === 0;

    return (
        <span className={styles.DdayBadge}>
            <span className={styles.DdayDate}>{date}</span>
            <span className={styles.DdayRemain}>{isDday ? 'D-Day' : `D-${daysRemain}`}</span>
        </span>
    );
}

export function RankBadge({ index, position, offset, variant = 'default' }) {
    const inlineStyle = position && offset ? { '--offset': `${offset}rem` } : null;

    return (
        <span style={inlineStyle} className={clsx(styles.RankBadge, styles[variant], position && styles[position])}>
            {index}
        </span>
    );
}
