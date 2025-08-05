'use client';

import MyStatus from '@/app/(auth)/mypage/components/MyStatus';
import AsideLayout from '@/app/layouts/AsideLayout/AsideLayout';

const data = [
    {
        id: '예시1',
        title: '학습공간',
        path: '#',
    },
    {
        id: 'notifications',
        title: '알림',
        path: '/mypage/notifications',
    },
    {
        id: '예시3',
        title: '나의강의',
        path: '#',
    },
    {
        id: '예시4',
        title: '나의 학습서비스',
        list: [
            { id: 'qna', title: '학습 Q&A', path: '/mypage/learning/qna' },
            { id: 'memo', title: '강의 메모', path: '/mypage/learning/memo' },
            { id: 'like', title: '좋아요', path: '/mypage/learning/like' },
            { id: 'point', title: '포인트', path: '/mypage/learning/point' },
        ],
    },
    {
        id: '예시5',
        title: '구매내역',
        list: [
            { id: '예시5-1', title: '예시5-1', path: '#' },
            { id: '예시5-2', title: '예시5-2', path: '#' },
            { id: '예시5-3', title: '예시5-3', path: '#' },
        ],
    },
    {
        id: '예시6',
        title: '나의 회원정보',
        list: [
            { id: 'edit-profile', title: '개인정보 수정', path: '/mypage/account/edit-profile' },
            { id: 'additional-info', title: '부가정보 수정', path: '/mypage/account/additional-info' },
            { id: 'withdraw', title: '회원탈퇴', path: '/mypage/account/withdraw' },
        ],
    },
];

export default function RootLayout({ children }) {
    return (
        <AsideLayout sidebarHeader={<MyStatus />} data={data}>
            {children}
        </AsideLayout>
    );
}
