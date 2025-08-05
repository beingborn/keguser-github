import FlexBox from '@/app/components/FlexBox/FlexBox';
import { Text } from '@/app/components/Typography/Typography';
import styles from '@/app/ui/ui.module.css';

export default function page() {
    return (
        <>
            <div className={styles.uiConts}>
                <h2 className={styles.uiText}>Text</h2>
                {/* Components */}
                <FlexBox>
                    <Text size="1" weight="bold" align="left">
                        안녕반갑습니다
                    </Text>
                    <Text size="2" weight="bold" align="left">
                        안녕반갑습니다
                    </Text>
                    <Text size="3" weight="bold" align="left">
                        안녕반갑습니다
                    </Text>
                    <Text size="4" weight="bold" align="left">
                        안녕반갑습니다
                    </Text>
                    <Text size="5" weight="bold" align="left">
                        안녕반갑습니다
                    </Text>
                    <Text size="6" weight="bold" align="left">
                        안녕반갑습니다
                    </Text>
                    <Text size="7" weight="bold" align="left">
                        안녕반갑습니다
                    </Text>
                    <Text size="8" weight="bold" align="left">
                        안녕반갑습니다
                    </Text>
                    <Text size="9" weight="bold" align="left">
                        안녕반갑습니다
                    </Text>
                </FlexBox>
            </div>
        </>
    );
}
