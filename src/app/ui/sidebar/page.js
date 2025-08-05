import Sidebar from '@/app/components/Sidebar/Sidebar';
import { SidebarProvider } from '@/app/components/Sidebar/SidebarContext';
import styles from '@/app/ui/ui.module.css';

const data = [
    {
        id: '예시1',
        title: '학습공간',
        path: '#',
    },
    {
        id: '예시2',
        title: '알림',
        path: '#',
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
            { id: '예시4-1', title: '예시4-1', path: '#' },
            { id: '예시4-2', title: '예시4-2', path: '#' },
            { id: '예시4-3', title: '예시4-3', path: '#' },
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
            { id: '예시6-1', title: '예시6-1', path: '#' },
            { id: '예시6-2', title: '예시6-2', path: '#' },
            { id: '예시6-3', title: '예시6-3', path: '#' },
        ],
    },
];

export default function Page() {
    return (
        <div className={styles.uiConts}>
            <h2 className={styles.uiTitle}>Sidebar</h2>
            {/* 실제 컴포넌트 삽입 */}
            <div style={{ maxWidth: '22.8rem' }}>
                <SidebarProvider data={data}>
                    <Sidebar />
                </SidebarProvider>
            </div>
        </div>
    );
}
