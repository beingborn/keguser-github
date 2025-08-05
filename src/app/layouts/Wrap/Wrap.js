import clsx from 'clsx';
import styles from '@/app/layouts/Wrap/Wrap.module.css';

export default function Wrap({ children }) {
    return <div className={clsx(styles.Wrap)}>{children}</div>;
}
