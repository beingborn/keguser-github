import clsx from 'clsx';
import styles from '@/app/components/Typography/Typography.module.css';

export function Text({ size, variant = 'p', weight = 'bold', align = 'left', color, className, children }) {
    const Tag = variant;
    const isWeightNum = !['regular', 'medium', 'bold'].includes(weight);
    const inlineStyle = {
        ...(color && { color: `var(--${color})` }),
        ...(isWeightNum && { fontWeight: weight }),
    };

    return (
        <Tag className={clsx(styles.Title, styles['lv' + size], styles[weight], styles[align], styles[color], className)} style={inlineStyle}>
            {children}
        </Tag>
    );
}

export function BodyText({ children, variant = 'p', emphasis, ...props }) {
    const color = emphasis ? 'txt-dark-sec' : 'txt-dark-thr';

    return (
        <Text className={styles.BodyText} variant={variant} weight="regular" color={color} {...props}>
            {children}
        </Text>
    );
}
