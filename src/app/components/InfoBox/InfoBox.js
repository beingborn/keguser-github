import clsx from 'clsx';
import { Children } from 'react';
import { Box } from '@/app/components/Box/Box';
import styles from '@/app/components/InfoBox/InfoBox.module.css';
import { Text } from '@/app/components/Typography/Typography';

export function InfoBox({ children }) {
    return <Box className={styles.InfoBox}>{children}</Box>;
}

function Item({ children }) {
    return <div className={styles.InfoItem}>{children}</div>;
}

function Title({ title }) {
    return (
        <Text color="txt-dark-sec" variant="strong" weight={400} className={styles.InfoItemTitle}>
            {title}
        </Text>
    );
}

function Value({ value, unit }) {
    return (
        <>
            &nbsp;
            <Text variant="span" weight={600} color="white" className={styles.InfoItemValue}>
                {value}
                {unit && unit}
            </Text>
        </>
    );
}

InfoBox.Item = Item;
InfoBox.Title = Title;
InfoBox.Value = Value;
