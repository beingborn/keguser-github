import { Tabs } from '@base-ui-components/react/tabs';
import clsx from 'clsx';
import styles from '@/app/components/Tab/Tab.module.css';

export function Tab({ children, defaultValue = '' }) {
    return (
        <Tabs.Root className={clsx(styles.TabWrapper)} defaultValue={defaultValue}>
            {children}
        </Tabs.Root>
    );
}

function List({ children, variant = 'default', position, itemCount, noBottomBorder = false }) {
    return (
        <Tabs.List
            className={clsx(
                styles.TabList,
                styles[variant],
                styles[position],
                itemCount && styles[`col${itemCount}`],
                noBottomBorder && styles.noBottomBorder
            )}
        >
            {children}
        </Tabs.List>
    );
}

function Button({ children, value }) {
    return (
        <Tabs.Tab className={styles.Tab} value={value}>
            {children}
        </Tabs.Tab>
    );
}

function Panel({ children, value, className }) {
    return (
        <Tabs.Panel className={clsx(styles.TabPanel, className)} value={value}>
            {children}
        </Tabs.Panel>
    );
}

Tab.List = List;
Tab.Button = Button;
Tab.Panel = Panel;
