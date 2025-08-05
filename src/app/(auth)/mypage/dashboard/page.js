/*
    ID   :   MDB_100
    NAME :   대시보드
    DATE :   2025. 07. 25.
*/

import { Box } from '@/app/components/Box/Box';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { Row } from '@/app/components/Grid/Grid';
import { SectionTitle } from '@/app/components/Title/SectionTitle';

/*
    공통 : 
    1. 박스 내부 타이틀 + 링크 (* flex, between, link로 이동) 
    => Box 공통으로 빼도 될 것 같음. BoxHeader (Children), BoxTitle(title), BoxMoreButton(href로 이동) 
*/
export default function Page() {
    return (
        <section>
            <SectionTitle title="대시보드">
                <span>블러와 126일째 성장중</span>
            </SectionTitle>
            <FlexBox direction="col" gap={2}>
                <Box>
                    <Box.Header>
                        <Box.Title title="최근 학습 클래스"></Box.Title>
                        <Box.MoreBtn path={'#'} />
                    </Box.Header>
                </Box>
                <Row columns={2} spacing={2}>
                    <Box>
                        <Box.Header>
                            <Box.Title title="1:1 온라인 코칭"></Box.Title>
                            <Box.MoreBtn path={'#'} />
                        </Box.Header>
                    </Box>
                    <Box>나의 메모</Box>
                </Row>
                <Row columns={3} spacing={2}>
                    <Box>학습 캘린더</Box>
                    <Box>포인트 랭킹</Box>
                    <Box>챌린지</Box>
                </Row>
            </FlexBox>
        </section>
    );
}
