/*
    ID   :   MCB_001
    NAME :   나의 강의 - 1:1 코칭 게시판 (학습 Q&A)
    DATE :   2025. 07. 25.
*/

import BoardFilter from '@/app/components/BoardFilter';
import { Button } from '@/app/components/Button/Button';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexMainConts from '@/app/components/FlexBox/FlexMainConts';
import { ImageBox } from '@/app/components/Image/Image';
import { InfoBox } from '@/app/components/InfoBox/InfoBox';
import { Table } from '@/app/components/Table/Table';
import { SectionTitle } from '@/app/components/Title/SectionTitle';

const columns = [
    { id: 'lecture', label: '강의명', align: 'left' },
    { id: 'title', label: '질문 제목', align: 'left' },
    { id: 'createdAt', label: '질문 등록일', align: 'center' },
    { id: 'answeredAt', label: '답변 완료일', align: 'center' },
    { id: 'status', label: '답변 상태', align: 'left' },
];

/**
 * P :
 * 답변 완료된 항목의 제목 셀 클릭 시
 * 답변 등록된 팝업 노출
 */
const data = [
    {
        lecture: <LectureCell title="쉽고 재밌게 배우는 모션 그래픽" image="/temp/lecture.jpg" />,
        title: '기획 1차 강의에 대해서 질문이 있는데 저는 어떻게 해야할까요.',
        createdAt: '2025.03.14',
        answeredAt: '2025.03.14',
        status: '미답변',
    },
    {
        lecture: <LectureCell title="쉽고 재밌게 배우는 모션 그래픽" image="/temp/lecture.jpg" />,
        title: '기획 1차 강의에 대해서 질문이 있는데 저는 어떻게 해야할까요.',
        createdAt: '2025.03.14',
        answeredAt: '2025.03.14',
        status: '미답변',
    },
];

function LectureCell({ title, image }) {
    return (
        <FlexBox align="center" gap={1.2} wrap>
            <ImageBox radius={0.8}>
                <img src={image} alt={title} />
            </ImageBox>
            <span>{title}</span>
        </FlexBox>
    );
}

export default function page() {
    return (
        <section>
            <FlexMainConts>
                <SectionTitle title="학습 Q&A" />
                <InfoBox>
                    <InfoBox.Item>
                        <InfoBox.Title title="질문 등록" />
                        <InfoBox.Value value="2" unit="건" />
                    </InfoBox.Item>
                    <InfoBox.Item>
                        <InfoBox.Title title="답변 완료" />
                        <InfoBox.Value value="1" unit="건" />
                    </InfoBox.Item>
                    <InfoBox.Item>
                        <InfoBox.Title title="답변 미완료" />
                        <InfoBox.Value value="1" unit="건" />
                    </InfoBox.Item>
                </InfoBox>
                <BoardFilter>
                    <BoardFilter.Select>
                        <option value="ex" disabled>
                            강의 전체
                        </option>
                        <option value="">클래스</option>
                        <option value="">로드맵</option>
                    </BoardFilter.Select>
                    <BoardFilter.Select grow>
                        <option value="ex" disabled>
                            강의명 전체
                        </option>
                        <option value="ex">쉽고 재밌게 배우는 모션 그래픽</option>
                        <option value="">한 입에 먹어버리는 타입스크립트</option>
                    </BoardFilter.Select>
                    <BoardFilter.Select>
                        <option value="ex" disabled>
                            질문 전체
                        </option>
                        <option value="">답변완료</option>
                        <option value="">미답변</option>
                    </BoardFilter.Select>
                </BoardFilter>
                <Table
                    label="학습 QNA 조회 결과"
                    colgroup={['30.2rem', '30.2rem', '11.2rem', '11.2rem', '11.2rem']}
                    columns={columns}
                    data={data}
                ></Table>
                <FlexBox justify="end">
                    <Button type="button" fixedWidth>
                        질문하기
                    </Button>
                </FlexBox>
            </FlexMainConts>
        </section>
    );
}
