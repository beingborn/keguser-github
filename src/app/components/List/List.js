import clsx from 'clsx';
import Link from 'next/link';
import { IcoArrowDown } from '@/app/assets/icons';
import styles from '@/app/components/List/List.module.css';

export function List({ children, variant = 'default' }) {
    return <ul className={clsx(styles.List, styles[variant])}>{children}</ul>;
}

function Item({ children }) {
    return <li className={styles.ListItem}>{children}</li>;
}

function Title({ title, path }) {
    return (
        <Link className={styles.ListTitle} href={path}>
            {title}
        </Link>
    );
}
function Date({ date = '2025.03.14', isRecent = false }) {
    return <span className={clsx(styles.ListDate, isRecent && styles.isRecent)}>{isRecent ? '5시간 전' : date}</span>;
}

function MoreButton() {
    return (
        <button type="button" className={styles.ListMore}>
            <span>더보기</span>
            <IcoArrowDown size={20} />
        </button>
    );
}

List.MoreButton = MoreButton;
List.Item = Item;
List.Title = Title;
List.Date = Date;
