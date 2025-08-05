'use client';

import clsx from 'clsx';
import styles from '@/app/components/Grid/Grid.module.css';
import useDeviceSize from '@/app/hooks/useDevice';

export function Row({ children, columns, spacing = 2, rowGap = 2, className, sm, md, lg }) {
    const { isDesktop, isTablet, isMobile } = useDeviceSize();

    let responsiveColumns = columns;

    if (sm && isMobile) responsiveColumns = sm;
    if (md && isTablet) responsiveColumns = md;
    if (lg && isDesktop) responsiveColumns = lg;

    const classes = clsx(styles.Row, spacing && styles[spacing], className);

    const inlineStyle = {
        '--spacing': spacing + 'rem',
        '--columns': responsiveColumns,
        '--rowGap': rowGap + 'rem',
    };

    return (
        <div className={classes} style={inlineStyle}>
            {children}
        </div>
    );
}

export function Col({ children, size }) {
    return (
        <div className={clsx(styles.Col)} style={size && { '--span': size }}>
            {children}
        </div>
    );
}

export function RatioRow({ children, spacing, className }) {
    return (
        <>
            <div className={clsx(styles.RatioGrid, spacing && styles[spacing], className)} style={{ '--spacing': spacing + 'rem' }}>
                {children}
            </div>
        </>
    );
}
