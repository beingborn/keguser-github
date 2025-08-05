import styles from './SummaryStats.module.css';

export default function SummaryCard({ children }) {
    return <div className={styles.SummaryCard}>{children}</div>;
}
