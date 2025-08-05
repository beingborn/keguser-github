'use client';

/*
    ID   :   UNT_001
    NAME :   공지사항
    DATE :   2025. 07. 29.
*/

import Link from 'next/link';
import BoardFilter from '@/app/components/BoardFilter';
import FlexMainConts from '@/app/components/FlexBox/FlexMainConts';
import { Pagination } from '@/app/components/Pagination/Pagination';
import { Table } from '@/app/components/Table/Table';
import { SectionTitle } from '@/app/components/Title/SectionTitle';
import { ColumnSize } from '@/app/constants/constants';

const columns = [
    { id: 'no', label: '번호', align: 'center' },
    {
        id: 'title',
        label: '제목',
        render: row => <Link href="/support/notice/detail">{row.title}</Link>,
        align: 'left',
    },
    { id: 'date', label: '등록일', align: 'center' },
    { id: 'views', label: '조회수', align: 'center' },
];

const data = [
    { no: '공지', title: '블러 신규 강좌 서비스 안내', date: '2025.04.14', views: 100 },
    { no: '공지', title: '블러 신규 강좌 서비스 안내', date: '2025.04.14', views: 100 },
    { no: '공지', title: '블러 신규 강좌 서비스 안내', date: '2025.04.14', views: 100 },
    { no: 6, title: '블러 신규 강좌 서비스 안내', date: '2025.04.14', views: 100 },
    { no: 5, title: '추석 연휴 후무 일정 안내', date: '2025.04.14', views: 100 },
    { no: 4, title: '블러 신규 강좌 서비스 안내', date: '2025.04.14', views: 100 },
    { no: 3, title: '블러 신규 강좌 서비스 안내', date: '2025.04.14', views: 100 },
    { no: 2, title: '블러 신규 강좌 서비스 안내', date: '2025.04.14', views: 100 },
    { no: 1, title: '블러 신규 강좌 서비스 안내', date: '2025.04.14', views: 100 },
];

export default function Page() {
    return (
        <section>
            <FlexMainConts inner={false}>
                <SectionTitle title="공지사항" />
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
                <Table label="공지사항" columns={columns} data={data} colgroup={[ColumnSize['sm'], 'auto', ColumnSize['sm'], ColumnSize['sm']]} />
                <Pagination />
            </FlexMainConts>
        </section>
    );
}
