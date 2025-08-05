import clsx from 'clsx';
import styles from '@/app/(noAuth)/auth.module.css';

export default function AuthInner({ children }) {
    return <div className={clsx(styles.AuthInner)}>{children}</div>;
}
