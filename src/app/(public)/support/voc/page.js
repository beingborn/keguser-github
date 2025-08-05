'use client';

/*
    ID   :   USG_001
    NAME :   고객의 소리
    DATE :   2025. 07. 29.
*/

import BoardFilter from '@/app/components/BoardFilter';
import { Button } from '@/app/components/Button/Button';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexMainConts from '@/app/components/FlexBox/FlexMainConts';
import { Pagination } from '@/app/components/Pagination/Pagination';
import { Table, TableWrapper } from '@/app/components/Table/Table';
import { SectionTitle } from '@/app/components/Title/SectionTitle';
import { ColumnSize } from '@/app/constants/constants';
import { VocView, VocWrite } from '@/app/dialog';

const columns = [
    { id: 'no', label: '번호', align: 'center' },
    {
        id: 'title',
        label: '제목',
        render: row => <VocView trigger={<button type="button">{row.title}</button>} />,
        align: 'left',
    },
    { id: 'date', label: '등록일', align: 'center' },
    { id: 'status', label: '조회수', align: 'center' },
];

const data = [
    { no: 6, title: '탈퇴가 제대로 되지 않습니다.', date: '2025.04.14', status: '답변대기' },
    { no: 5, title: '미수료 강의 재수강하고싶어요', date: '2025.04.14', status: '답변대기' },
    { no: 4, title: '미수료 강의 재수강하고싶어요', date: '2025.04.14', status: '답변완료' },
    { no: 3, title: '미수료 강의 재수강하고싶어요', date: '2025.04.14', status: '답변완료' },
    { no: 2, title: '미수료 강의 재수강하고싶어요', date: '2025.04.14', status: '답변완료' },
    { no: 1, title: '미수료 강의 재수강하고싶어요', date: '2025.04.14', status: '답변완료' },
];

export default function Page() {
    return (
        <section>
            <FlexMainConts inner={false}>
                <SectionTitle title="고객의 소리" />
                <BoardFilter>
                    <BoardFilter.Select>
                        <option value="ex" disabled>
                            선택
                        </option>
                        <option value="">제목</option>
                        <option value="">내용</option>
                    </BoardFilter.Select>
                    <BoardFilter.Input grow />
                </BoardFilter>
                <TableWrapper>
                    <Table
                        label="고객의 소리"
                        columns={columns}
                        data={data}
                        colgroup={[ColumnSize['sm'], 'auto', ColumnSize['sm'], ColumnSize['sm']]}
                    />
                    <FlexBox justify="end">
                        <VocWrite
                            trigger={
                                <Button type="button" fixedWidth>
                                    의견 남기기
                                </Button>
                            }
                        />
                    </FlexBox>
                </TableWrapper>
                <Pagination />
            </FlexMainConts>
        </section>
    );
}
