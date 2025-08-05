import styles from '@/app/(public)/support/faq/components/Faq.module.css';

export default function FaqAnswer({ children }) {
    return <div className={styles.FaqAnswer}>{children}</div>;
}
