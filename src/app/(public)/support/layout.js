'use client';

import { SectionTitle } from '@/app/components/Title/SectionTitle';
import AsideLayout from '@/app/layouts/AsideLayout/AsideLayout';

const data = [
    {
        id: 'notice',
        title: '공지사항',
        path: '/support/notice',
    },
    {
        id: 'faq',
        title: 'FAQ',
        path: '/support/faq',
    },
    {
        id: 'voc',
        title: '고객의 소리',
        path: '/support/voc',
    },
    {
        id: 'customer',
        title: '제휴 문의',
        path: '/support/partnership',
    },
];

export default function RootLayout({ children }) {
    return (
        <AsideLayout sidebarHeader={<SectionTitle title="고객센터" />} data={data}>
            {children}
        </AsideLayout>
    );
}
