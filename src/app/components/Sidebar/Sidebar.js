'use client';
import { Suspense } from 'react';
import styles from '@/app/components/Sidebar/Sidebar.module.css';
import { SidebarItem } from '@/app/components/Sidebar/SidebarItem';

export default function Sidebar({ header }) {
    return (
        <>
            {header && <>{header}</>}
            <nav className={styles.SidebarWrapper}>
                <ul>
                    <Suspense fallback={<div>사이드바 로딩중..</div>}>
                        <SidebarItem />
                    </Suspense>
                </ul>
            </nav>
        </>
    );
}
