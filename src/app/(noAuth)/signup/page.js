'use client';

/*
    ID   :   UMJ_001
    NAME :   회원가입 1단계(14세미만/14세이상)
    DATE :   2025. 06. 16
*/

import styles from '@/app/(noAuth)/auth.module.css';
import AuthAlreadyLink from '@/app/(noAuth)/components/AuthAlreadyLink';
import { AuthInfo } from '@/app/(noAuth)/components/AuthInfo';
import AuthInner from '@/app/(noAuth)/components/AuthInner';
import { OptionButtonGroup, OptionButton } from '@/app/components/Button/Button';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { InfoItem } from '@/app/components/InfoList/InfoList';
import SectionTitleGroup from '@/app/components/Title/SectionTitle';

export default function Page() {
    function AuthType() {
        return (
            <>
                <OptionButtonGroup>
                    <OptionButton render="a" href="/signup/form">
                        <div className={styles.AuthTypeLink}>
                            <p>
                                일반 회원
                                <br />
                                (만 14세 이상)
                            </p>
                            <span>만 14세 이상 내국인</span>
                        </div>
                    </OptionButton>
                    <OptionButton render="a" href="/signup/youth">
                        <div className={styles.AuthTypeLink}>
                            <p>
                                어린이 회원
                                <br />
                                (만 14세 미만)
                            </p>
                            <span>만 14세 미만 내국인</span>
                        </div>
                    </OptionButton>
                </OptionButtonGroup>
            </>
        );
    }

    return (
        <>
            <SectionTitleGroup title="회원가입" desc="해당하는 회원가입 방식을 선택해 주세요." />
            <AuthInner>
                <FlexBox direction="col" gap="1.6">
                    <AuthType />
                    <AuthInfo title="만 14세 미만 회원 안내">
                        <InfoItem>
                            개인정보보호법 제22조 6항에 의해 만 14세 미만 어린이/학생은 법정대리인(보호자)의
                            <br /> 동의가 있어야 가입할 수 있습니다.
                        </InfoItem>
                        <InfoItem>실명확인 정보는 가입완료 전까지 저장되지 않습니다.</InfoItem>
                    </AuthInfo>
                </FlexBox>
            </AuthInner>
            <AuthAlreadyLink />
        </>
    );
}
