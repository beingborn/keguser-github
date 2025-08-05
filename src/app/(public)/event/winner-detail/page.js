'use client';

/*
    ID   :   EPD_001
    NAME :   당첨자 발표 상세 보기
    DATE :   2025. 07. 28.
*/

import BoardView from '@/app/components/Board/BoardView';
import FlexMainConts from '@/app/components/FlexBox/FlexMainConts';
import { Table } from '@/app/components/Table/Table';
import { SectionTitle } from '@/app/components/Title/SectionTitle';

const columns = [
    { id: 'number', label: '번호', align: 'center' },
    { id: 'name', label: '성함', align: 'center' },
    { id: 'phone', label: '연락처', align: 'center' },
];

const data = [
    { number: '1', name: '홍*동', phone: '010-****-****' },
    { number: '2', name: '홍*동', phone: '010-****-****' },
    { number: '3', name: '홍*동', phone: '010-****-****' },
];

export default function Page() {
    return (
        <section>
            <FlexMainConts>
                <SectionTitle title="이벤트" />
                <BoardView>
                    <BoardView.Header title="블러 웰컴 선물이벤트 당첨자 발표" createdAt="2025.03.14" updatedAt="2025.03.14" views="50" />
                    <BoardView.Body>
                        <p style={{ marginBottom: '20px' }}>이벤트 당첨자를 발표합니다.</p>
                        <Table variant="bordered" label="테이블" columns={columns} data={data} colgroup={['23.33%', '23.33%', 'auto']} />
                        <BoardView.MetaList />
                    </BoardView.Body>
                </BoardView>
                <BoardView.Navigation />
            </FlexMainConts>
        </section>
    );
}
