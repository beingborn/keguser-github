import clsx from 'clsx';
import styles from '@/app/layouts/Container/Container.module.css';

export default function Container({ children, variant }) {
    return <main className={clsx(styles.Container, styles[variant])}>{children}</main>;
}
