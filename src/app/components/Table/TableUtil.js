import clsx from 'clsx';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import styles from '@/app/components/Tables/Tables.module.css';

export function ButtonGroup({ children }) {
    return (
        <FlexBox align="center" gap="0.8">
            {children}
        </FlexBox>
    );
}
