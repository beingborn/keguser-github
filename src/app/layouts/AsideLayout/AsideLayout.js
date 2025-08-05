'use client';

import { usePathname } from 'next/navigation';
import FlexInner from '@/app/components/FlexBox/FlexInner';
import Sidebar from '@/app/components/Sidebar/Sidebar';
import { SidebarProvider } from '@/app/components/Sidebar/SidebarContext';
import { SectionTitle } from '@/app/components/Title/SectionTitle';
import styles from '@/app/layouts/layouts.module.css';

export default function AsideLayout({ children, data, pagetitle, sidebarHeader, aside }) {
    const pathname = usePathname();
    const isResultPage = pathname.includes('result');

    const renderWithSidebar = () => {
        return (
            <SidebarProvider data={data}>
                <FlexInner gap={3.2} wrap>
                    {!isResultPage && (
                        <aside className={styles.AsideWrapper}>
                            {pagetitle && <SectionTitle title={pagetitle} />}
                            <Sidebar header={sidebarHeader} />
                        </aside>
                    )}
                    <div className={styles.AsideContent}>{children}</div>
                </FlexInner>
            </SidebarProvider>
        );
    };

    const renderAsideOnly = () => {
        return (
            <FlexInner gap={3.2} wrap>
                {aside && <aside className={styles.AsideWrapper}>{aside}</aside>}
                <div className={styles.AsideContent}>{children}</div>
            </FlexInner>
        );
    };

    return data ? renderWithSidebar() : renderAsideOnly();
}
