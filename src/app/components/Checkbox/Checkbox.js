import clsx from 'clsx';
import styles from '@/app/components/Checkbox/Checkbox.module.css';
import { CheckboxContext, useCheckboxContext } from '@/app/components/Checkbox/CheckboxContext';
import FlexBox from '@/app/components/FlexBox/FlexBox';

export function CheckboxGroup({ label, type = 'multi', children, direction = 'row', disabled, values, onChange, className }) {
    const isChecked = value => values.includes(value);

    const toggleValue = ({ checked, value }) => {
        if (type === 'multi') {
            if (checked) {
                onChange(values.concat(value));
            } else {
                onChange(values.filter(v => v !== value));
            }
        }

        if (type === 'single') {
            if (checked) {
                onChange([value]);
            } else {
                onChange([]);
            }
        }
    };

    return (
        <fieldset>
            <legend>{label}</legend>
            <CheckboxContext.Provider value={{ isChecked, toggleValue }}>
                <div className={clsx(styles.CheckboxGroup, styles[direction])}>{children}</div>
            </CheckboxContext.Provider>
        </fieldset>
    );
}

export function Checkbox({ children = null, value, disabled = false, checked = false, onChange }) {
    const context = useCheckboxContext();
    const LabelTag = children !== null ? 'label' : null;

    if (!context) {
        return (
            <LabelTag className={styles.CheckboxLabel}>
                <input
                    className={styles.Checkbox}
                    type="checkbox"
                    disabled={disabled}
                    checked={checked}
                    onChange={({ target: { checked } }) => onChange(checked)}
                />
                {children}
            </LabelTag>
        );
    }

    const { isChecked, toggleValue } = context;

    return (
        <LabelTag className={styles.CheckboxLabel}>
            <input
                className={styles.Checkbox}
                type="checkbox"
                disabled={disabled}
                checked={isChecked(value)}
                onChange={({ target: { checked } }) => toggleValue({ checked, value })}
            />
            {children}
        </LabelTag>
    );
}

// TODO :: ChipGroup 컴포넌트 생성 필요
// TODO :: Chip 애니메이션 높이 늘어남 해결 필요
export function Chip({ children, variant, value, size = 'md', full = false, className }) {
    const context = useCheckboxContext();
    const { isChecked, toggleValue } = context;

    return (
        <label className={clsx(styles.Chip, styles[size], full && styles.full, styles[variant], className)}>
            <input type="checkbox" checked={isChecked(value)} onChange={({ target: { checked } }) => toggleValue({ checked, value })} />
            {children}
        </label>
    );
}
