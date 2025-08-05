'use client';

/*
    ID   :   
    NAME :   1:1 문의
    DATE :   2025. 07. 30.
*/

import BoardFilter from '@/app/components/BoardFilter';
import { Button } from '@/app/components/Button/Button';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexMainConts from '@/app/components/FlexBox/FlexMainConts';
import { Pagination } from '@/app/components/Pagination/Pagination';
import { Table, TableWrapper } from '@/app/components/Table/Table';
import { SectionTitle } from '@/app/components/Title/SectionTitle';
import { ColumnSize } from '@/app/constants/constants';
import { PersonalInquiryView, PersonalInquiryWrite } from '@/app/dialog';

const columns = [
    { id: 'no', label: '번호', align: 'center' },
    {
        id: 'title',
        label: '제목',
        render: row => <PersonalInquiryView trigger={<button type="button">{row.title}</button>} />,
        align: 'left',
    },
    { id: 'author', label: '작성자', align: 'center' },
    { id: 'date', label: '등록일', align: 'center' },
    { id: 'status', label: '답변상태', align: 'center' },
];

const data = [
    { no: 6, title: '임직원을 추가하고 싶습니다.', author: 'B**n', date: '2025.04.14', status: '답변대기' },
    { no: 5, title: '계열사는 별도로 등록해야하나요?', author: 'B**n', date: '2025.04.14', status: '답변대기' },
    { no: 4, title: '계열사는 별도로 등록해야하나요?', author: 'B**n', date: '2025.04.14', status: '답변완료' },
    { no: 3, title: '계열사는 별도로 등록해야하나요?', author: 'B**n', date: '2025.04.14', status: '답변완료' },
    { no: 2, title: '계열사는 별도로 등록해야하나요?', author: 'B**n', date: '2025.04.14', status: '답변완료' },
    { no: 1, title: '계열사는 별도로 등록해야하나요?', author: 'B**n', date: '2025.04.14', status: '답변완료' },
];

export default function Page() {
    return (
        <section>
            <FlexMainConts inner={false}>
                <SectionTitle title="1:1 문의" />
                <BoardFilter>
                    <BoardFilter.Input grow />
                    <Button type="button" variant="secondary" size="sm">
                        초기화
                    </Button>
                </BoardFilter>
                <TableWrapper>
                    <Table
                        label="1:1 문의"
                        columns={columns}
                        data={data}
                        colgroup={[ColumnSize['sm'], 'auto', ColumnSize['sm'], ColumnSize['sm'], ColumnSize['sm']]}
                    />
                    <FlexBox justify="end">
                        <PersonalInquiryWrite
                            trigger={
                                <Button type="button" fixedWidth>
                                    문의하기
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
