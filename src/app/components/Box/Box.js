import clsx from 'clsx';
import Link from 'next/link';
import { IcoArrowRight } from '@/app/assets/icons';
import styles from '@/app/components/Box/Box.module.css';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { Text } from '@/app/components/Typography/Typography';

export function Box({ children, bg = 'var(--bg-dark-box)', radius = 1.2, padding = 2.4, className }) {
    return (
        <div
            style={{ '--bg': bg, '--radius': radius + 'rem', '--padding': padding + 'rem' }}
            className={clsx(styles.Box, radius && styles.radius, padding && styles.padding, className)}
        >
            {children}
        </div>
    );
}

export function BoxHeader({ children }) {
    return (
        <FlexBox align="center" justify="between">
            {children}
        </FlexBox>
    );
}

export function BoxTitle({ title }) {
    return <Text>{title}</Text>;
}

export function BoxMoreBtn({ path = '#' }) {
    return (
        <Link href={path}>
            <IcoArrowRight />
        </Link>
    );
}

Box.Header = BoxHeader;
Box.Title = BoxTitle;
Box.MoreBtn = BoxMoreBtn;
