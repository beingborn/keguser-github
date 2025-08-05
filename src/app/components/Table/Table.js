import clsx from 'clsx';
import { Button } from '../Button/Button';
import { FormControl } from '../Form/Form';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import styles from '@/app/components/Table/Table.module.css';

export function TableHead({ column, align = 'center', children, ...props }) {
    return (
        <th className={clsx(styles.TableHead)} {...props}>
            {children ?? column.label}
        </th>
    );
}

export function TableCell({ value, align = 'center', children, ...props }) {
    return (
        <td className={clsx(styles.TableCell, styles[align])} {...props}>
            {children ?? value}
        </td>
    );
}

export function EmptyStateCell({ colspan, state = '데이터가 없습니다.' }) {
    return <TableCell colSpan={colspan} value={state} />;
}

export function InfoTable({ variant = 'default', colgroup, colored, label, children }) {
    return (
        <div className={clsx(styles[variant], styles.col, colored && styles.colored)}>
            <table className={styles.Table}>
                {colgroup && (
                    <colgroup>
                        {colgroup.map((col, index) => (
                            <col key={index} style={{ width: col }} />
                        ))}
                    </colgroup>
                )}
                <caption>{label}</caption>
                {children}
            </table>
        </div>
    );
}

export function TableWrapper({ children }) {
    return (
        <FlexBox direction="col" gap={2}>
            {children}
        </FlexBox>
    );
}

export function Table({ variant = 'default', label, columns, colored, data, stateMessage = '데이터가 없습니다', colgroup }) {
    const columnsLength = colgroup.length;
    const dataValid = data.length > 0;

    return (
        <div className={clsx(styles[variant], styles.col, colored && styles.colored)}>
            <table className={styles.Table}>
                {colgroup && (
                    <colgroup>
                        {colgroup.map((col, index) => (
                            <col key={index} style={{ width: col }} />
                        ))}
                    </colgroup>
                )}
                <caption>{label}</caption>
                <thead>
                    <tr>
                        {columns.map(column => {
                            return <TableHead key={column.id} column={column} align={column.align} />;
                        })}
                    </tr>
                </thead>
                <tbody>
                    {dataValid ? (
                        data.map((row, index) => (
                            <tr key={index}>
                                {columns.map(column => (
                                    <TableCell key={column.id} value={column.render ? column.render(row) : row[column.id]} align={column.align} />
                                ))}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <EmptyStateCell colspan={columnsLength} state={stateMessage} />
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export function TableRow({ label, required, value, children, labelAction = false }) {
    return (
        <tr className={styles.TableRow}>
            <th className={clsx(styles.TableHead, required && styles.required, labelAction && styles.hasLabelAction)}>
                {labelAction ? (
                    <FlexBox direction="col" gap={0.8} align="start">
                        {label} {labelAction}
                    </FlexBox>
                ) : (
                    label
                )}
            </th>
            <td className={clsx(styles.TableCell)}>{value ?? children}</td>
        </tr>
    );
}

export const RowTable = ({ variant = 'default', label, colgroup = ['20rem', 'auto'], children }) => {
    return (
        <div className={clsx(styles[variant], styles.row)} style={{ width: '100%' }}>
            <table className={styles.Table}>
                <caption>{label}</caption>
                {colgroup && (
                    <colgroup>
                        {colgroup.map((col, index) => (
                            <col key={index} style={{ width: col }} />
                        ))}
                    </colgroup>
                )}
                <tbody>{children}</tbody>
            </table>
        </div>
    );
};

export function TableInput({ ...props }) {
    return <FormControl variant="table" {...props} />;
}

export function TableButton({ children, ...props }) {
    return (
        <Button size="sm" {...props}>
            {children}
        </Button>
    );
}

export function CellGroup({ children, direction = 'row', className }) {
    const alignProps = direction === 'row' ? 'center' : 'start';

    return (
        <FlexBox gap={1.2} align={alignProps} direction={direction} className={styles.CellGroup}>
            {children}
        </FlexBox>
    );
}
