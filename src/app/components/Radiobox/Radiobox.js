import clsx from 'clsx';
import styles from '@/app/components/Radiobox/Radiobox.module.css';
import { RadioboxContext, useRadioboxContext } from '@/app/components/Radiobox/RadioboxContext';

export function RadioboxGroup({ label, direction = 'col', children, values, onChange }) {
    return (
        <fieldset>
            <legend>{label}</legend>
            <RadioboxContext.Provider value={{ values, onChange }}>
                <div className={clsx(styles.RadioboxGroup, styles[direction])}>{children}</div>
            </RadioboxContext.Provider>
        </fieldset>
    );
}

export function Radiobox({ children, name, defaultChecked, value, disabled }) {
    const context = useRadioboxContext();
    const { values, onChange } = context;

    return (
        <label className={styles.RadioboxLabel}>
            <input
                className={styles.Radiobox}
                type="radio"
                checked={values !== undefined && values === value}
                onChange={e => onChange(e.target.value)}
                value={value}
                name={name}
                defaultChecked={defaultChecked}
                disabled={disabled}
            />
            {children}
        </label>
    );
}
