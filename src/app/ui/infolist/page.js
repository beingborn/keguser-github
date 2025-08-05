import FlexBox from '@/app/components/FlexBox/FlexBox';
import { InfoItem, InfoList } from '@/app/components/InfoList/InfoList';
import styles from '@/app/ui/ui.module.css';

export default function Page() {
    return (
        <div className={styles.uiConts}>
            <h2 className={styles.uiTitle}>InfoList</h2>
            <FlexBox gap="2">
                <InfoList type="slash">
                    <InfoItem>
                        개인정보보호법 제22조 6항에 의해 만 14세 미만 어린이/학생은 법정대리인(보호자)의 <br />
                        동의가 있어야 가입할 수 있습니다.
                    </InfoItem>
                    <InfoItem>실명 확인 정보는 가입완료 전까지 저장되지 않습니다.</InfoItem>
                </InfoList>
            </FlexBox>
            <FlexBox gap="2">
                <InfoList type="bullet">
                    <InfoItem>
                        개인정보보호법 제22조 6항에 의해 만 14세 미만 어린이/학생은 법정대리인(보호자)의 <br />
                        동의가 있어야 가입할 수 있습니다.
                    </InfoItem>
                    <InfoItem>실명 확인 정보는 가입완료 전까지 저장되지 않습니다.</InfoItem>
                </InfoList>
            </FlexBox>
        </div>
    );
}
