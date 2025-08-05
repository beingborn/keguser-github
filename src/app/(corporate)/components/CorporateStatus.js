import FlexBox from '@/app/components/FlexBox/FlexBox';
import { SectionTitle } from '@/app/components/Title/SectionTitle';
import { Text } from '@/app/components/Typography/Typography';

export default function CorporateStatus() {
    return (
        <FlexBox direction="col" gap={0.4}>
            <Text weight="medium" color="txt-dark-sec">
                블러 주식회사
            </Text>
            <SectionTitle title="학습 관리" />
        </FlexBox>
    );
}
