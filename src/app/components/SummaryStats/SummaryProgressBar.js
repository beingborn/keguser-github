import styles from './SummaryStats.module.css';

export default function SummaryProgressBar({ value, max }) {
    return <progress className={styles.SummaryProgressBar} value={value} max={max}></progress>;
}
