import styles from '@/app/components/EmptyMessage/EmptyMessage.module.css';

export default function EmptyMessage({ title = '' }) {
    return <p className={styles.EmptyMessage}>{title}를 준비 중입니다.</p>;
}
