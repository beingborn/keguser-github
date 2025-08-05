import FlexBox from '@/app/components/FlexBox/FlexBox';
import { InfoBox } from '@/app/components/InfoBox/InfoBox';

import styles from '@/app/ui/ui.module.css';

export default function page() {
    return (
        <div className={styles.uiConts}>
            <h2 className={styles.uiTitle}>InfoBox</h2>
            <FlexBox gap="2">
                <InfoBox>
                    <InfoBox.Item>
                        <InfoBox.Title title="질문 등록" />
                        <InfoBox.Value value={2} unit="건" />
                    </InfoBox.Item>
                    <InfoBox.Item>
                        <InfoBox.Title title="질문 등록" />
                        <InfoBox.Value value={2} unit="건" />
                    </InfoBox.Item>
                    <InfoBox.Item>
                        <InfoBox.Title title="질문 등록" />
                        <InfoBox.Value value={2} unit="건" />
                    </InfoBox.Item>
                </InfoBox>
            </FlexBox>
        </div>
    );
}
