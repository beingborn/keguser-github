'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import styles from '@/app/(noAuth)/auth.module.css';
import AuthInner from '@/app/(noAuth)/components/AuthInner';
import { EasyLogin } from '@/app/(noAuth)/components/EasyLogin';
import { IcoUser, IcoCircleClose, IcoLock, IcoEyeOn, IcoEyeOff } from '@/app/assets/icons';
import { BottomActionGroup, BottomActionButton } from '@/app/components/Button/BottomActionGroup';
import Divider from '@/app/components/Divider/Divider';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { FormControl } from '@/app/components/Form/Form';

function LoginLinks() {
    return (
        <FlexBox align="center" gap="2" className={styles.LoginLinks}>
            <Link href="/idfind">아이디 찾기</Link>
            <Divider height="1.4" />
            <Link href="/pwfind">비밀번호 찾기</Link>
            <Divider height="1.4" />
            <Link href="/signup">회원가입</Link>
        </FlexBox>
    );
}

export default function Page() {
    const [id, setId] = useState('');
    const [pw, setPw] = useState('');
    const [inputType, setInputType] = useState('password');

    const handleInputType = () => {
        setInputType(inputType === 'password' ? 'text' : 'password');
    };

    return (
        <>
            <AuthInner>
                <div className={styles.LoginForm}>
                    <Image src="/logo/logo_bler.svg" width="152" height="48" alt="블러 로고" />
                    <form>
                        <FlexBox direction="col" gap="0.4">
                            <FormControl
                                type="text"
                                placeholder="아이디를 입력해 주세요."
                                value={id}
                                onChange={setId}
                                label={<IcoUser size="24" />}
                                actions={
                                    <button type="button" onClick={() => setId('')}>
                                        <IcoCircleClose size="20" />
                                    </button>
                                }
                            />
                            <FormControl
                                type={inputType}
                                placeholder="비밀번호를 입력해 주세요."
                                value={pw}
                                onChange={setPw}
                                label={<IcoLock size="24" />}
                                actions={
                                    <>
                                        <button type="button" onClick={handleInputType}>
                                            {inputType === 'password' ? <IcoEyeOff size="20" /> : <IcoEyeOn size="20" />}
                                        </button>
                                        <button type="button" onClick={() => setPw('')}>
                                            <IcoCircleClose size="20" />
                                        </button>
                                    </>
                                }
                            />
                            <FormControl
                                type="password"
                                placeholder="비밀번호를 입력해 주세요."
                                label={<IcoLock size="24" />}
                                state="error"
                                errorMessage="비밀번호가 틀립니다."
                                actions={
                                    <>
                                        <button type="button">
                                            <IcoEyeOn size="20" />
                                        </button>
                                        <button type="button">
                                            <IcoEyeOff size="20" />
                                        </button>
                                        <button type="button">
                                            <IcoCircleClose size="20" />
                                        </button>
                                    </>
                                }
                            />
                        </FlexBox>
                        <BottomActionGroup flexible>
                            <BottomActionButton disabled>로그인</BottomActionButton>
                        </BottomActionGroup>
                        {/* NOTE : 활성화 시 */}
                        {/* <Button type="button" full>
                        로그인
                    </Button> */}
                    </form>
                </div>
            </AuthInner>
            <LoginLinks />
            <Divider direction="col" />
            <EasyLogin />
        </>
    );
}
