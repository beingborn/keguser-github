'use client';

/*
    ID   :   UPT_001
    NAME :   제휴문의 목록
    DATE :   2025. 07. 29.
*/

import BoardFilter from '@/app/components/BoardFilter';
import { Button } from '@/app/components/Button/Button';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexMainConts from '@/app/components/FlexBox/FlexMainConts';
import { Pagination } from '@/app/components/Pagination/Pagination';
import { Tab } from '@/app/components/Tab/Tab';
import { Table, TableWrapper } from '@/app/components/Table/Table';
import { SectionTitle } from '@/app/components/Title/SectionTitle';
import { ColumnSize } from '@/app/constants/constants';
import { PartnershipView, PartnershipWrite } from '@/app/dialog';

const columns = [
    { id: 'no', label: '번호', align: 'center' },
    { id: 'category', label: '구분', align: 'center' },
    {
        id: 'title',
        label: '제목',
        render: row => <PartnershipView trigger={<button type="button">{row.title}</button>} />,
        align: 'left',
    },
    { id: 'date', label: '등록일', align: 'center' },
    { id: 'status', label: '답변상태', align: 'center' },
];

const data = [
    {
        no: 6,
        category: '단체/제휴/기업문의',
        title: '제휴 문의 드립니다.',
        date: '2025.04.14',
        status: '답변대기',
    },
    {
        no: 5,
        category: '콘텐츠 제휴',
        title: '개발 연합동아리에서 제휴하고 싶습니다.',
        date: '2025.04.12',
        status: '답변대기',
    },
    {
        no: 4,
        category: '콘텐츠 제휴',
        title: '콘텐츠 공급 제휴 문의드립니다.',
        date: '2025.04.11',
        status: '답변완료',
    },
    {
        no: 3,
        category: '단체/제휴/기업문의',
        title: '제휴 문의 드립니다.',
        date: '2025.04.10',
        status: '답변완료',
    },
    {
        no: 2,
        category: '단체/제휴/기업문의',
        title: '제휴 문의 드립니다.',
        date: '2025.04.09',
        status: '답변완료',
    },
    {
        no: 1,
        category: '기타',
        title: '기타 문의 드립니다.',
        date: '2025.04.08',
        status: '답변완료',
    },
];

export default function Page() {
    return (
        <section>
            <FlexMainConts inner={false}>
                <SectionTitle title="제휴 문의" />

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
                <Tab defaultValue="1">
                    <Tab.List variant="noRadiusBox">
                        <Tab.Button value="1">전체</Tab.Button>
                        <Tab.Button value="2">단체/제휴/기업문의</Tab.Button>
                        <Tab.Button value="3">콘텐츠 제휴</Tab.Button>
                        <Tab.Button value="4">기타</Tab.Button>
                    </Tab.List>
                    <Tab.Panel value="1">
                        <TableWrapper>
                            <Table
                                label="공지사항"
                                columns={columns}
                                data={data}
                                colgroup={[ColumnSize['sm'], ColumnSize['md'], 'auto', ColumnSize['sm'], ColumnSize['sm']]}
                            />
                            <FlexBox justify="end">
                                <PartnershipWrite
                                    trigger={
                                        <Button type="button" fixedWidth>
                                            의견 남기기
                                        </Button>
                                    }
                                />
                            </FlexBox>
                        </TableWrapper>
                        <Pagination />
                    </Tab.Panel>
                </Tab>
            </FlexMainConts>
        </section>
    );
}
