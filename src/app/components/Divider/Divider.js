'use client';

import clsx from 'clsx';
import { Children } from 'react';
import styles from '@/app/components/Divider/Divider.module.css';
import FlexBox from '@/app/components/FlexBox/FlexBox';

export default function Divider({ direction = 'row', height = '1' }) {
    const isRow = direction === 'row';

    const classes = clsx(styles.Divider, { [styles.Col]: !isRow }, { [styles.Row]: isRow });

    return <div className={classes} style={{ '--height': height + 'rem' }}></div>;
}

export function DividerGroup({ array, children, className, gap = 0.8 }) {
    const items = Children.toArray(array);

    // 마지막 요소 제외 요소, Divider Return
    const DividerItems = items.flatMap((child, index) => {
        const isLast = index === items.length - 1;

        return isLast ? [child] : [child, <Divider key={index} />];
    });

    return (
        <FlexBox align="center" gap={gap} className={styles.DividerGroup}>
            {DividerItems}
        </FlexBox>
    );
}

export function DividerList({ list, children }) {
    const hasList = Array.isArray(list) && list.length > 0;

    return (
        <ul className={styles.DividerList}>
            {hasList
                ? list.map((item, idx) => (
                      <li className={styles.DividerItem} key={idx}>
                          {item}
                      </li>
                  ))
                : children}
        </ul>
    );
}

function Item({ children }) {
    return <li className={styles.DividerItem}>{children}</li>;
}

DividerList.Item = Item;
