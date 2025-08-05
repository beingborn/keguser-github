'use client';

import Image from 'next/image';
import CircleProgressBar from '@/app/components/CircleProgressBar/CircleProgressBar';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import styles from '@/app/ui/ui.module.css';

export default function Page() {
    return (
        <div className={styles.uiConts}>
            <h2 className={styles.uiTitle}>CircleProgressBar</h2>
            <FlexBox gap={2} align="center">
                <CircleProgressBar total={10} done={3} size="sm" />
                <CircleProgressBar total={10} done={5} size="md" />
                <CircleProgressBar total={10} done={4} size="lg" />
            </FlexBox>
            <h2 className={styles.uiTitle}>CircleProgressBar - Color</h2>
            <FlexBox gap={2} align="center">
                <CircleProgressBar total={10} done={1} size="md" pathColor="yellow-dark" />
                <CircleProgressBar total={10} done={2} size="md" pathColor="teal-dark" />
                <CircleProgressBar total={10} done={3} size="md" pathColor="teal-light" />
                <CircleProgressBar total={10} done={4} size="md" pathColor="pink-dark" />
                <CircleProgressBar total={10} done={5} size="md" pathColor="pink-light" />
            </FlexBox>
        </div>
    );
}
