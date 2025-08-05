import Badge, { DdayBadge, RankBadge } from '@/app/components/Badge/Badge';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import styles from '@/app/ui/ui.module.css';

export default function page() {
    const box = {
        padding: '2.4rem',
        backgroundColor: 'var(--pri-light)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'start',
        position: 'relative',
        width: '40rem',
        height: '20rem',
        padding: '1.2rem',
        borderRadius: '1.2rem',
        zIndex: '2',
    };

    return (
        <div className={styles.uiConts}>
            <h2 className={styles.uiTitle}>Badge</h2>
            <FlexBox gap="2.4">
                <div style={box}>
                    <Badge label="오프라인" position="top-left" offset="0.8" />
                </div>
                <div style={box}>
                    <Badge label="온라인" position="top-left" offset="1.2" />
                </div>
            </FlexBox>
            <h2 className={styles.uiTitle}>Badge Color</h2>
            <FlexBox gap="1.6">
                <Badge label="오프라인" variant="primary" position="static" />
                <Badge label="온라인" variant="pointPink" position="static" />
                <Badge label="온라인" variant="secondary" position="static" />
                <Badge label="온라인" variant="gray" position="static" />
            </FlexBox>
            <h2 className={styles.uiTitle}>FreeBadge</h2>
            <FlexBox gap="2.4">
                <div style={box}>
                    <Badge label="무료" variant="free" position="top-right" offset="1" />
                </div>
                <div style={box}>
                    <Badge label="무료" variant="free" position="top-right" offset="1" />
                </div>
            </FlexBox>
            <h2 className={styles.uiTitle}>RankBadge</h2>
            <FlexBox gap="2.4">
                <div style={box}>
                    <RankBadge index="1" variant="accent" position="top-left" offset="0" />
                </div>
                <div style={box}>
                    <RankBadge index="2" position="top-left" offset="0" />
                </div>
            </FlexBox>
            <h2 className={styles.uiTitle}>DdayBadge</h2>
            <FlexBox gap="2.4">
                <div style={box}>
                    <DdayBadge date="11.08" daysRemain={2} />
                </div>
                <div style={box}>
                    <DdayBadge date="11.08" daysRemain={0} />
                </div>
            </FlexBox>
        </div>
    );
}
