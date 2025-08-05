import styles from './SummaryStats.module.css';

export default function SummaryStats({ items }) {
    return (
        <div>
            {items.map(item => (
                <div key={item.label} className={styles.SummaryStats}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                </div>
            ))}
        </div>
    );
}
