/*
    ID   :   UID_001 ~ UID_002
    NAME :   아이디 찾기 > 인증번호 입력
    DATE :   2025. 08. 01
*/

import AuthInner from '@/app/(noAuth)/components/AuthInner';
import { IcoCircleClose } from '@/app/assets/icons';
import { BottomActionGroup, BottomActionButton } from '@/app/components/Button/BottomActionGroup';
import { Button } from '@/app/components/Button/Button';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { FormGroup, FormControl } from '@/app/components/Form/Form';
import SectionTitleGroup from '@/app/components/Title/SectionTitle';

export default function Page() {
    return (
        <>
            <SectionTitleGroup title="아이디 찾기" desc="회원 정보에 등록한 휴대폰 번호와 이름을 입력해 주세요." />
            <AuthInner>
                <FlexBox direction="col" gap={1.6}>
                    {/* 
                        Case. 인증번호 전송 완료 시 
                        - 이름 입력란 비활성화
                        - 휴대폰번호 입력란 비활성화
                        - 인증번호 입력란 Show
                        
                        - 버튼 (인증번호 전송) => 버튼 (확인)
                     */}
                    <FormGroup label="이름" control={<FormControl wrapSize="full" type="text" placeholder="이름을 입력해 주세요." />} />
                    <FormGroup label="휴대폰 번호" control={<FormControl wrapSize="full" type="tel" placeholder="휴대폰 번호를 입력해주세요." />} />
                    <FormGroup
                        label="인증 번호"
                        control={
                            <FormControl
                                type="number"
                                placeholder="인증 번호를 입력해 주세요."
                                timer="03:00"
                                actions={
                                    <button type="button">
                                        <IcoCircleClose size="20" />
                                    </button>
                                }
                            />
                        }
                        actions={
                            <Button type="button" variant="secondary">
                                재전송
                            </Button>
                        }
                    />
                </FlexBox>
                <BottomActionGroup flexible>
                    <BottomActionButton>인증번호 전송</BottomActionButton>
                </BottomActionGroup>
            </AuthInner>
        </>
    );
}
