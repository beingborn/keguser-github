'use client';

import clsx from 'clsx';
import Link from 'next/link';
import styles from '@/app/components/Card/Card.module.css';
import { CardProvider, useCardContext } from '@/app/components/Card/CardContext';

function Top({ children }) {
    const { variant } = useCardContext();

    return <div className={clsx(styles.BgCardTop, variant && styles[variant])}>{children}</div>;
}

function Content({ children }) {
    return <div className={styles.BgCardContent}>{children}</div>;
}

export function BgCard({ path = '#', variant = 'default', hasRanking = false, page, radius = false, src = '/temp/teacher.jpg', children }) {
    function getBackgroundStyle(variant, src) {
        switch (variant) {
            case 'default':
                return { backgroundImage: `linear-gradient(180deg, rgba(32, 32, 32, 0.00) 42.14%, rgba(32, 32, 32, 0.94) 80%), url(${src})` };
            case 'fill':
                return { backgroundImage: `url(${src})` };
        }
    }

    const inlineStyle = getBackgroundStyle(variant, src);

    return (
        <CardProvider variant={variant} page={page}>
            <Link
                href={path}
                className={clsx(styles.gradient, styles[variant], styles.BgCard, radius && styles.radius, hasRanking && styles.hasRanking)}
                style={inlineStyle}
            >
                {children}
            </Link>
        </CardProvider>
    );
}

BgCard.Top = Top;
BgCard.Content = Content;
