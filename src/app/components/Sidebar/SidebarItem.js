'use client';
import clsx from 'clsx';
import Link from 'next/link';
import { useRef } from 'react';
import { IcoArrowDown } from '@/app/assets/icons';
import styles from '@/app/components/Sidebar/Sidebar.module.css';
import { useSidebarContext } from '@/app/components/Sidebar/SidebarContext';

export function SidebarItem() {
    const { data } = useSidebarContext();

    return <>{data && data.map(menu => <SidebarDepth1 key={menu.id} item={menu} />)}</>;
}

function SidebarDepth1({ item }) {
    const { depth1, setDepth1 } = useSidebarContext();
    const isDepth1Active = depth1 !== null && depth1 === item.id;
    const hasSubList = Array.isArray(item.list) && item.list.length > 0;

    const toggleDepth1 = () =>
        setDepth1(prev => {
            return prev === item.id ? null : item.id;
        });

    return (
        <li>
            {hasSubList ? (
                <>
                    <button type="button" onClick={toggleDepth1} className={clsx(styles.SidebarButton, { [styles.isActive]: isDepth1Active })}>
                        {item.title}
                        <IcoArrowDown />
                    </button>
                    <SidebarSubList list={item.list} isShowSubMenu={isDepth1Active} />
                </>
            ) : (
                <Link href={item.path} onClick={toggleDepth1} className={clsx(styles.SidebarButton, { [styles.isActive]: isDepth1Active })}>
                    {item.title}
                </Link>
            )}
        </li>
    );
}

function SidebarSubList({ list, isShowSubMenu }) {
    const contentHeight = useRef(null);
    const { depth2, setDepth2 } = useSidebarContext();
    const toggleDepth2 = id =>
        setDepth2(prev => {
            return prev === id ? null : id;
        });
    const contentActiveHeight = isShowSubMenu ? `${contentHeight.current?.scrollHeight / 10}rem` : '0';

    return (
        <ul
            ref={contentHeight}
            style={{
                '--content-height': contentActiveHeight,
            }}
            className={clsx(styles.SidebarSubList, { [styles.isVisible]: isShowSubMenu })}
        >
            {list &&
                list.map(item => (
                    <li className={styles.SidebarSubItem} key={item.id}>
                        <Link href={item.path} onClick={() => toggleDepth2(item.id)} className={clsx({ [styles.isActive]: depth2 === item.id })}>
                            {item.title}
                        </Link>
                    </li>
                ))}
        </ul>
    );
}
