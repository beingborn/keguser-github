import FlexBox from '@/app/components/FlexBox/FlexBox';
import styles from '@/app/components/Title/Title.module.css';
import { Text } from '@/app/components/Typography/Typography';

export default function SectionTitleGroup({ title, desc }) {
    return (
        <FlexBox direction="col" gap="0" align="center">
            <SectionTitle title={title} />
            {desc && (
                <Text variant="p" color="txt-dark-thr" align="center">
                    {desc}
                </Text>
            )}
        </FlexBox>
    );
}

export function SectionTitle({ title, children, align, ...props }) {
    return (
        <Text className={styles.SectionTitle} align={align} variant="h2" size="4" {...props}>
            {title}
            {children}
        </Text>
    );
}

export function SectionSubTitle({ title, ...props }) {
    return (
        <Text variant="h3" size="6" className={styles.SectionSubTitle} {...props}>
            {title}
        </Text>
    );
}
