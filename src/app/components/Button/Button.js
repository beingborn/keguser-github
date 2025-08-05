import clsx from 'clsx';
import styles from '@/app/components/Button/Button.module.css';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { Text } from '@/app/components/Typography/Typography';

export function Button({
    children,
    type = 'type',
    icon,
    render,
    size = 'md',
    variant = 'primary',
    round,
    border,
    full,
    outline,
    fullHeight,
    fixedWidth,
    disabled,
    className,
    ...props
}) {
    const Tag = render ? render : 'button';

    return (
        <Tag
            className={clsx(
                styles.Button,
                styles[variant],
                round && styles.round,
                full && styles.full,
                outline && styles.outline,
                fullHeight && styles.fullHeight,
                size && styles[size],
                border && styles.border,
                fixedWidth && styles.fixedWidth,
                className
            )}
            disabled={disabled}
            type={type}
            {...props}
        >
            {icon}
            {children}
        </Tag>
    );
}

export function ButtonGroup({ children }) {
    return <div className={styles.ButtonGroup}>{children}</div>;
}

export function OptionButtonGroup({ children }) {
    return (
        <FlexBox align="center" gap="1.2">
            {children}
        </FlexBox>
    );
}

export function TextButton({ label, icon, color = 'txt-dark-sec', iconPosition = 'right', ...props }) {
    return (
        <button type="button" className={styles.TextButton} {...props}>
            {iconPosition === 'left' && icon}
            <Text variant="span" color={color} weight="regular">
                {label}
            </Text>
            {iconPosition === 'right' && icon}
        </button>
    );
}

export function OptionButton({ children, render = 'button', href, isActive, ...props }) {
    const Tag = render === 'a' ? 'a' : 'button';

    return (
        <Tag {...(Tag === 'a' && href ? { href } : {})} className={clsx(styles.OptionButton, isActive && styles.isActive)} {...props}>
            {children}
        </Tag>
    );
}
