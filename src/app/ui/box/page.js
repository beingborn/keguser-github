import Image from 'next/image';
import { Box } from '@/app/components/Box/Box';
import FlexBox from '@/app/components/FlexBox/FlexBox';

import styles from '@/app/ui/ui.module.css';

export default function page() {
    return (
        <div className={styles.uiConts}>
            <h2 className={styles.uiTitle}>Box</h2>
            <FlexBox gap="2">
                <Box>Box 데이터</Box>
                <Box radius="0">Box 데이터</Box>
                <Box bg="var(--txt-white-sec)">Box 데이터</Box>
                <Box padding="0.8">Box 데이터</Box>
            </FlexBox>
        </div>
    );
}
