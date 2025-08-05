import FlexBox from '@/app/components/FlexBox/FlexBox';
import styles from '@/app/ui/ui.module.css';

export default function page() {
    return (
        <>
            <style>
                {`
                    .temp {background-color: var(--pri-main); color: #fff; padding: 12px 16px; border-radius: 8px;}
                `}
            </style>
            <div className={styles.uiConts}>
                <h2 className={styles.uiTitle}>FlexBox</h2>
                {/* 실제 컴포넌트 삽입 */}
                <div>
                    <FlexBox gap="2" align="center">
                        <FlexBox inline className="temp">
                            인라인 박스
                        </FlexBox>
                        <FlexBox inline className="temp">
                            Inline
                        </FlexBox>
                    </FlexBox>
                </div>
                <div>
                    <FlexBox gap="2" direction="col">
                        <FlexBox className="temp">아이템 세로정렬</FlexBox>
                        <FlexBox className="temp">flex-direction</FlexBox>
                    </FlexBox>
                </div>
                <div>
                    <FlexBox justify="between">
                        <FlexBox inline className="temp">
                            공간 분배
                        </FlexBox>
                        <FlexBox inline className="temp">
                            justify
                        </FlexBox>
                    </FlexBox>
                </div>
                <div>
                    <FlexBox align="center" gap="2">
                        <FlexBox inline className="temp">
                            세로 정렬
                        </FlexBox>
                        <FlexBox inline className="temp">
                            align
                            <br />
                            <br />
                            <br />
                        </FlexBox>
                    </FlexBox>
                </div>
            </div>
        </>
    );
}
