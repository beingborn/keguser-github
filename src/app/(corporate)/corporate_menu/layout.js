'use client';

import CorporateStatus from '@/app/(corporate)/components/CorporateStatus';
import AsideLayout from '@/app/layouts/AsideLayout/AsideLayout';

const data = [
    {
        id: 'dashboard',
        title: '한눈에 보기',
        path: '/corporate_menu/dashboard',
    },
    {
        id: 'notice',
        title: '공지사항',
        path: '/corporate_menu/notice',
    },
    {
        id: '예시3',
        title: '임직원 현황',
        path: '#',
    },
    {
        id: '예시4',
        title: '학습현황',
        path: '#',
    },
    {
        id: '예시5',
        title: '기업정보 관리',
        path: '#',
    },
    {
        id: '예시6',
        title: '담당자 정보 관리',
        path: '#',
    },
    {
        id: 'personal_inquiry',
        title: '1:1 문의',
        path: '/corporate_menu/personal_inquiry',
    },
];

export default function RootLayout({ children }) {
    return (
        <AsideLayout sidebarHeader={<CorporateStatus />} data={data}>
            {children}
        </AsideLayout>
    );
}
