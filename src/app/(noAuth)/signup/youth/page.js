'use client';

/*
    ID   :   UMJ_002
    NAME :   회원가입 2단계(법정대리인 본인인증)
    DATE :   2025. 06. 16
*/

import { useState } from 'react';
import styles from '@/app/(noAuth)/auth.module.css';
import { AuthInfo } from '@/app/(noAuth)/components/AuthInfo';
import AuthInner from '@/app/(noAuth)/components/AuthInner';
import { BottomActionGroup, BottomActionButton } from '@/app/components/Button/BottomActionGroup';
import { Button, OptionButtonGroup, OptionButton } from '@/app/components/Button/Button';
import { Checkbox, CheckboxGroup, Chip } from '@/app/components/Checkbox/Checkbox';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { InfoItem } from '@/app/components/InfoList/InfoList';
import SectionTitleGroup from '@/app/components/Title/SectionTitle';
import { Text } from '@/app/components/Typography/Typography';

export default function Page() {
    const [guardian, setGuardian] = useState(false);

    return (
        <>
            <SectionTitleGroup title="회원가입 (만 14세 미만)" desc="법정대리인(보호자)본인인증후, 회원가입 페이지로 이동합니다." />
            <AuthInner>
                <FlexBox direction="col" gap="1.6">
                    {/* 회원가입 방식 선택 */}
                    <OptionButtonGroup>
                        <OptionButton isActive>
                            보호자 <br />
                            휴대폰 본인 인증
                        </OptionButton>
                        <OptionButton>
                            보호자 <br />
                            I-PIN(아이핀)본인 인증
                        </OptionButton>
                    </OptionButtonGroup>
                    <AuthInfo title="법정대리인(보호자) 본인인증">
                        <InfoItem>
                            만 14세 미만의 회원가입 시 법정대리인(보호자)의 동의와 본인 확인이 필요합니다. <br />
                            가입하려는 대상자의 보호자이며, 회원가입에 대해 동의하는 경우, 아래 방법 중 하나를 <br />
                            선택하여 보호자 본인인증 절차를 진행해 주세요.
                        </InfoItem>
                    </AuthInfo>
                </FlexBox>
                <div className={styles.GuardianBox}>
                    <div className={styles.GuardianSign}>
                        <Text variant="strong" color="txt-dark-sec">
                            법정대리인
                        </Text>
                        <input type="text" readOnly value="이창덕" />
                    </div>
                    <Checkbox checked={guardian} onChange={setGuardian}>
                        &quot;만 14세 미만 회원의 보호자(법정대리인)임을 확인합니다.&quot;
                    </Checkbox>
                </div>
                <BottomActionGroup flexible>
                    <BottomActionButton variant="secondary">취소</BottomActionButton>
                    <BottomActionButton>확인</BottomActionButton>
                </BottomActionGroup>
            </AuthInner>
        </>
    );
}
