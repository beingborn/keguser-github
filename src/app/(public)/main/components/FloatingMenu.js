'use client';

import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { IcoTalk, IcoVideo, IcoArrowTop } from '@/app/assets/icons';
import useLoginTest from '@/app/hooks/useLoginTest';
import main from '@/app/(public)/main/main.module.css';

export default function FloatingMenu() {
    return (
        <div className={main.FloatingMenu}>
            <LoginTest />
            <Link href="#" className={main.FloatingMenuBtn}>
                <span className="sr-only">영상 사용법 안내</span>
                <IcoVideo size="32" />
            </Link>
            <Link href="#" className={main.FloatingMenuBtn}>
                <span className="sr-only">챗톡</span>
                <Image src="/svg/ico_talk.svg" width="32" height="32" alt="채널 톡 임시 이미지" />
            </Link>
            <TopBtn />
        </div>
    );
}

function TopBtn() {
    const [scrollY, setScrollY] = useState(0);
    const [TopBtnVisible, setTopBtnVisible] = useState(false);

    const handleFollow = () => {
        setScrollY(window.pageYOffset);

        if (scrollY > 300) {
            setTopBtnVisible(true);
        } else {
            setTopBtnVisible(false);
        }
    };

    const handleTop = () => {
        setScrollY(0);
        setTopBtnVisible(false);
    };

    useEffect(() => {
        const watch = () => {
            window.addEventListener('scroll', handleFollow);
        };
        watch();

        return () => {
            window.removeEventListener('scroll', handleFollow);
        };
    });

    return (
        <Link href="#wrap" onClick={handleTop} className={clsx(main.FloatingMenuBtn, main.TopBtn, TopBtnVisible && main.isActive)}>
            <span className="sr-only">탑버튼</span>
            <IcoArrowTop size="32" />
        </Link>
    );
}

function LoginTest() {
    const { isLogin, toggleLogin } = useLoginTest();

    return (
        <button onClick={toggleLogin} className={clsx(main.FloatingMenuBtn, main.LoginTest, isLogin && main.isActive)}>
            {isLogin ? '로그인' : '미로그인'}
        </button>
    );
}
