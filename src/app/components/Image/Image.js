import clsx from 'clsx';
import styles from '@/app/components/Image/Image.module.css';

export function ImageBox({ border = true, radius = 1.2, className, children }) {
    return (
        <div className={clsx(border && styles.borderBox, className)} style={{ '--radius': radius + 'rem' }}>
            {children}
        </div>
    );
}
