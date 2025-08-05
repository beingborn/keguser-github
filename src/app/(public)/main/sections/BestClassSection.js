import { MainSectionTitle, MainSectionWrapper } from '@/app/(public)/main/components';
import Badge from '@/app/components/Badge/Badge';
import { Box } from '@/app/components/Box/Box';
import { Card } from '@/app/components/Card/Card';
import FlexBox from '@/app/components/FlexBox/FlexBox';

export default function BestClassSection() {
    return (
        <MainSectionWrapper>
            <MainSectionTitle title="지금 뜨는 BEST 클래스" />
            <Box>
                <FlexBox align="center" justify="start" gap="1.6">
                    {Array.from({ length: 5 }).map((_, idx) => (
                        <Card key={idx + 1} direction="row">
                            <Card.Index index={idx + 1} />
                            <Card.Thumbnail src="/temp/bestclass.jpg" width="139" height="77" />
                            <FlexBox direction="col" align="start" gap="0.4">
                                <Badge variant="gray" position="static" label="블렌디드" />
                                <Card.Title title="기초부터 심화까지 한번에 배우는 모션그래픽" />
                            </FlexBox>
                        </Card>
                    ))}
                </FlexBox>
            </Box>
        </MainSectionWrapper>
    );
}
