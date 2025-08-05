'use client';
import clsx from 'clsx';
import Link from 'next/link';
import { useState } from 'react';
import { data } from './data';
import { IcoHamburger, IcoThunder } from '@/app/assets/icons';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexInner from '@/app/components/FlexBox/FlexInner';
import styles from '@/app/layouts/Gnb/Gnb.module.css';

export default function Gnb() {
    const [active, setActive] = useState(false);

    return (
        <div className={styles.GnbWrapper}>
            <FlexInner className={styles.GnbInner}>
                <nav className={styles.GnbNav}>
                    <div className={styles.GnbArea}>
                        <ul className={styles.GnbMenu}>
                            <li className={styles.GnbHoverArea} onMouseEnter={() => setActive(true)} onMouseLeave={() => setActive(false)}>
                                <button className={styles.GnbTrigger} type="button">
                                    <FlexBox gap="0.4" align="center">
                                        <IcoHamburger />
                                        카테고리
                                    </FlexBox>
                                </button>
                                <GnbSubMenu isOpen={active} setIsOpen={setActive} />
                            </li>
                            <li>
                                <Link href="#">클래스</Link>
                            </li>
                            <li>
                                <Link href="#">로드맵</Link>
                            </li>
                            <li>
                                <Link href="#">
                                    <FlexBox gap="0.4" align="center">
                                        얼리버드 할인 <IcoThunder />
                                    </FlexBox>
                                </Link>
                            </li>
                            <li>
                                <Link href="#">
                                    <FlexBox gap="0.4">
                                        무료 특강 <span className={styles.FreeLabel}>FREE</span>
                                    </FlexBox>
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <ul className={styles.GnbNavRight}>
                        <li>
                            <Link href="#">이벤트</Link>
                        </li>
                        <li>
                            <Link href="#">국비지원</Link>
                        </li>
                        <li>
                            <Link href="#">기업교육</Link>
                        </li>
                        <li>
                            <Link href="#">강사전용</Link>
                        </li>
                    </ul>
                </nav>
            </FlexInner>
        </div>
    );
}

function GnbSubMenu({ isOpen }) {
    return (
        <div className={clsx(styles.GnbSubMenu, isOpen && styles.isActive)}>
            <div className={styles.GnbSubMenuInner}>
                <ul className={styles.GnbSubMenuList}>
                    {data.map(menu => (
                        <GnbSubItem key={menu.id} menu={menu} />
                    ))}
                </ul>
                <div className={styles.GnbSubBackDrop}></div>
            </div>
        </div>
    );
}

function GnbSubItem({ menu }) {
    return (
        <li className={styles.GnbSubMenuItem}>
            <a href={menu.path}>{menu.name}</a>
            {menu.list && (
                <ul className={styles.GnbSubMenuList2}>
                    {menu.list.map(subMenu => (
                        <li key={subMenu.id}>
                            <a href={subMenu.path}>{subMenu.name}</a>
                        </li>
                    ))}
                </ul>
            )}
        </li>
    );
}
