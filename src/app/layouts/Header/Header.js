'use client';

import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import { IcoSearch, IcoAlarm, IcoCart } from '@/app/assets/icons';
import DropDown from '@/app/components/Dropdown/Dropdown';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexInner from '@/app/components/FlexBox/FlexInner';
import { Text } from '@/app/components/Typography/Typography';
import useLoginTest from '@/app/hooks/useLoginTest';
import Gnb from '@/app/layouts/Gnb/Gnb';
import styles from '@/app/layouts/Header/Header.module.css';

export default function Header() {
    return (
        <header className={styles.HeaderWrapper}>
            <FlexInner align="center" justify="between" className={styles.HeaderInner}>
                <FlexBox align="center" gap="3.2">
                    <Link href="/">
                        <Image src="/logo/logo_bler_white.svg" alt="블러" width={76} height={24} />
                    </Link>
                    <FlexBox inline align="center" className={styles.HeaderSearch}>
                        <input type="text" className={styles.HeaderSearchInput} placeholder="어떤 강의를 찾으시나요?" />
                        <button type="button" className={styles.HeaderSearchIco}>
                            <IcoSearch />
                        </button>
                    </FlexBox>
                </FlexBox>
                <HeaderUtils />
            </FlexInner>
            <Gnb />
        </header>
    );
}

function HeaderUtils() {
    const { isLogin } = useLoginTest();

    return (
        <div className={styles.HeaderUtils}>
            {!isLogin ? (
                <Link href="/login" className={styles.RegisterLink}>
                    로그인/회원가입
                </Link>
            ) : (
                <>
                    <FlexBox align="center" gap="2">
                        <UserInfo />
                        <FlexBox align="center" gap="0.4">
                            <Alarm hasNotification />
                            <Cart itemCount={33} />
                        </FlexBox>
                    </FlexBox>
                </>
            )}
        </div>
    );
}

function UserInfo() {
    return (
        <FlexBox gap="0.4" align="center">
            <UserLevel />
            <UserMenu />
        </FlexBox>
    );
}

function UserLevel({ level = 1 }) {
    return <Image src="/temp/user_level.svg" alt="홍길동 님 유저 등급" width="24" height="24" />;
}

function UserMenu({ user = '홍길동' }) {
    return (
        <DropDown onOpenhover label={<Text size="8">{user}</Text>}>
            <DropDown.Item>
                <Link href="#">마이페이지</Link>
            </DropDown.Item>
            <DropDown.Item>
                <Link href="#">나의 강의</Link>
            </DropDown.Item>
            <DropDown.Item>
                <Link href="#">좋아요</Link>
            </DropDown.Item>
            <DropDown.Item>
                <Link href="#">회원정보 수정</Link>
            </DropDown.Item>
            <DropDown.Item>
                <button type="button">로그아웃</button>
            </DropDown.Item>
        </DropDown>
    );
}

function Alarm({ hasNotification = false }) {
    return (
        <Link href="#" className={clsx(styles.HeaderUtilButton, styles.Alarm)}>
            <span className="sr-only">알림함</span>
            <IcoAlarm size="36" />
            {hasNotification && <span className={styles.Dot}></span>}
        </Link>
    );
}

function Cart({ itemCount }) {
    const hasItems = itemCount > 0;

    return (
        <Link href="#" className={clsx(styles.HeaderUtilButton, styles.Cart, hasItems && styles.isActive)}>
            <span className="sr-only">장바구니</span>
            <IcoCart size="36" />
            {hasItems && <span className={styles.ItemCount}>{itemCount}</span>}
        </Link>
    );
}
