import { MainSectionTitle, MainSectionWrapper } from '@/app/(public)/main/components';
import main from '@/app/(public)/main/main.module.css';
import Badge from '@/app/components/Badge/Badge';
import { Box } from '@/app/components/Box/Box';
import { Card } from '@/app/components/Card/Card';

export default function BestRoadMapSection() {
    return (
        <MainSectionWrapper>
            <MainSectionTitle title="한번에 끝내는 BEST 로드맵" />
            <Box>
                <div className={main.BestRoadMap}>
                    <Card variant="bestRoad">
                        <Card.Thumbnail src="/temp/bestloadmap.jpg" responsive>
                            <Badge label="블렌디드" offset="1" />
                        </Card.Thumbnail>
                        <Card.Title title="블러가 설계한 AX 교육 로드맵" />
                    </Card>
                    <Card variant="bestRoad">
                        <Card.Thumbnail src="/temp/bestloadmap.jpg" responsive>
                            <Badge label="블렌디드" offset="1" />
                        </Card.Thumbnail>
                        <Card.Title title="React와 TypeScript로 시작하는 프론트엔드 개발 로드맵" />
                    </Card>
                    <Card variant="bestRoad">
                        <Card.Thumbnail src="/temp/bestloadmap.jpg" responsive>
                            <Badge label="블렌디드" offset="1" />
                        </Card.Thumbnail>
                        <Card.Title title="Javascript 풀스택 로드맵 (+트위터 클론앱 만들기)" />
                    </Card>
                    <Card variant="bestRoad">
                        <Card.Thumbnail src="/temp/bestloadmap.jpg" responsive>
                            <Badge label="블렌디드" offset="1" />
                        </Card.Thumbnail>
                        <Card.Title title="블러 MD가 선언한 2025 트렌드 강의 로드맵" />
                    </Card>
                </div>
            </Box>
        </MainSectionWrapper>
    );
}
