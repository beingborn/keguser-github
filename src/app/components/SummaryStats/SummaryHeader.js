import styles from './SummaryStats.module.css';
import { Text } from '@/app/components/Typography/Typography';

export default function SummaryHeader({ point, name, progress, image }) {
    const hasNamedImage = image && name;

    return (
        <div className={styles.SummaryHeader}>
            {hasNamedImage && <div className={styles.LecturerImage}>{image}</div>}
            {!hasNamedImage && image}

            {point && (
                <Text align="center" variant="span" size="6">
                    {point}P
                </Text>
            )}

            {name && (
                <Text align="center" variant="span" size="6">
                    {name}
                </Text>
            )}

            {progress}
        </div>
    );
}
