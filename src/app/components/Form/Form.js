'use client';

import { Field } from '@base-ui-components/react/field';
import clsx from 'clsx';
import { Children } from 'react';
import { isValidElement, cloneElement } from 'react';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import styles from '@/app/components/Form/Form.module.css';
import { Text } from '@/app/components/Typography/Typography';

export function FormRoot({ children, ...rest }) {
    return <Field.Root {...rest}>{children}</Field.Root>;
}

// FormGroup > Wrapper 역할 및 기본 간격 제어, Flex 방향 제어
export function FormGroup({ variant = 'default', direction, emphasis = false, desc, label, option, required, control, actions }) {
    const Control = isValidElement(control) ? cloneElement(control, { withWrapper: true }) : control;
    const isInfo = variant === 'info';

    return (
        <FormRoot className={clsx(styles.FormGroup, styles[direction], styles[variant])}>
            {label && (
                <FormLabel className={clsx(styles.FormGroupLabel, emphasis && styles.emphasis)} required={required}>
                    {label}
                    {option && <span>{option}</span>}
                </FormLabel>
            )}
            {desc && (
                <Text variant="p" className={styles.FormGroupDesc}>
                    {desc}
                </Text>
            )}
            {actions ? (
                <FlexBox align="center" className={styles.FormWithButton} gap="1.2" full={isInfo ? undefined : true}>
                    {Control}
                    {actions}
                </FlexBox>
            ) : (
                Control
            )}
        </FormRoot>
    );
}

export function FormLabel({ required, children, className }) {
    return <Field.Label className={clsx(styles.FormLabel, required && styles.required, className)}>{children}</Field.Label>;
}

// Scale Layout 제어
export function FormWrapper({ wrapSize, grow = false, children, withWrapper, className }) {
    const classes = clsx(styles.FormWrapper, grow && styles.grow, styles[wrapSize], className && styles[className]);
    const Tag = withWrapper ? 'div' : FormRoot;

    return <Tag className={classes}>{children}</Tag>;
}

export function FormControl({
    size = 'lg',
    timer,
    wrapSize,
    label,
    actions,
    round,
    withWrapper = false,
    grow = false,
    state,
    errorMessage,
    value,
    onChange,
    disabled = false,
    variant = 'default',
    ...rest
}) {
    const isError = state === 'error';
    const actionCount = actions?.type === 'button' ? Children.count(actions) : actions?.props.children.length;

    const classes = clsx(styles.Input, styles[size], styles[state], styles[variant], actionCount > 1 ? styles.multiAction : styles.singleAction, {
        [styles.round]: round,
        [styles.grow]: grow,
        [styles.disabled]: disabled,
    });

    return (
        <>
            <FormWrapper grow={grow} wrapSize={wrapSize} withWrapper={withWrapper}>
                {label && (
                    <FormLabel className={styles.InputLabel}>
                        <span>{label}</span>
                    </FormLabel>
                )}
                <Field.Control {...rest} className={classes} disabled={disabled} value={value ?? ''} onChange={e => onChange(e.target.value)} />
                {timer && <span className={styles.Timer}>{timer}</span>}
                {actions && (
                    <FlexBox align="center" gap=".6" className={styles.InputActions}>
                        {actions}
                    </FlexBox>
                )}
            </FormWrapper>
            {isError && <p className={styles[state]}>{errorMessage}</p>}
        </>
    );
}

export function Label({ required, children, ...rest }) {
    return (
        <label {...rest} className={clsx(styles.Label, required && styles.required)}>
            {children}
        </label>
    );
}

export function FormSelect({ size = 'sm', wrapSize, unit, grow = false, children, variant, className, theme = 'default', ...rest }) {
    return (
        <FormWrapper withWrapper wrapSize={wrapSize} grow={grow} className={className}>
            <select {...rest} className={clsx(styles.Select, styles[size], styles[variant], theme && styles[`theme-${theme}`])}>
                {children}
            </select>
            {unit && <Text variant="span">{unit}</Text>}
        </FormWrapper>
    );
}

export function Checkbox({ children = null, disabled = false, checked = false, onChange }) {
    const hasLabel = children !== null;
    const inputCheck = (
        <input
            className={styles.Checkbox}
            type="checkbox"
            disabled={disabled}
            checked={checked}
            onChange={e => {
                const isChecked = e.target.checked;
                onChange(isChecked);
            }}
        />
    );

    return hasLabel ? (
        <label className={styles.Label}>
            {inputCheck}
            {children}
        </label>
    ) : (
        inputCheck
    );
}
