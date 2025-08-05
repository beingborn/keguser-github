'use client';

/*
    ID   :   UNT_002
    NAME :   공지사항 상세보기
    DATE :   2025. 07. 29.
*/

import BoardView from '@/app/components/Board/BoardView';
import FlexMainConts from '@/app/components/FlexBox/FlexMainConts';
import { SectionTitle } from '@/app/components/Title/SectionTitle';

export default function Page() {
    return (
        <section>
            <FlexMainConts>
                <SectionTitle title="공지사항" />
                <BoardView>
                    <BoardView.Header title="블러 신규 강좌 서비스 안내" createdAt="2025.03.14" updatedAt="2025.03.14" views="50" />
                    <BoardView.Body>
                        <p>블러에서 흥미로운 콘텐츠들을 편리하게 만나보세요!</p>
                        <br />
                        <p>블러에서는 교육분야에서 전문성을 인정 받은 강사님들의 훌륭한 온/오프라인 강의를 만나볼 수 있습니다. </p>
                        <p>블러에서 만나볼 수 있는 다양한 강의와 이벤트들을 기대해도 좋습니다.</p>
                        <br />
                        <p>이제부터 블러에서 특별한 경험이 시작됩니다!</p>
                        <p>새롭게 제공하는 블러의 강의를 계속해서 사랑해 주세요! 언제나 가장 좋은 서비스를 제공하기 위해 최선을 다하겠습니다.</p>
                        <BoardView.MetaList fileName="추가 강좌 리스트.pdf" />
                    </BoardView.Body>
                </BoardView>
                <BoardView.Navigation />
            </FlexMainConts>
        </section>
    );
}
