/*
    ID   :   UPW_001 ~ UPW_003
    NAME :   비밀번호 찾기
    DATE :   2025. 06. 30
*/

import AuthInner from '@/app/(noAuth)/components/AuthInner';
import { IcoCircleClose } from '@/app/assets/icons';
import { BottomActionGroup, BottomActionButton } from '@/app/components/Button/BottomActionGroup';
import { Button } from '@/app/components/Button/Button';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { FormGroup, FormControl } from '@/app/components/Form/Form';
import { InfoList, InfoItem } from '@/app/components/InfoList/InfoList';
import SectionTitleGroup from '@/app/components/Title/SectionTitle';

export default function Page() {
    return (
        <>
            <SectionTitleGroup title="비밀번호 찾기" desc="회원 정보에 등록한 아이디와 휴대폰 번호를 입력해 주세요." />
            <AuthInner>
                <FlexBox direction="col" gap={1.6}>
                    {/* 
                        Case. 인증번호 전송 완료 시 
                        - 이름 입력란 비활성화
                        - 휴대폰번호 입력란 비활성화
                        - 인증번호 입력란 Show
                        
                        - 버튼 (인증번호 전송) => 버튼 (확인)

                        Case. 인증번호 확인 완료시 
                        - 새 비밀번호 입력란 활성화
                        - 새 비밀번호 확인 입력란 활성화
                        - 버튼 (확인) => 비밀번호 변경
                     */}
                    <FormGroup label="아이디" control={<FormControl type="text" placeholder="아이디를 입력해 주세요." />} />
                    <FormGroup label="휴대폰 번호" control={<FormControl type="tel" placeholder="휴대폰 번호를 입력해주세요." />} />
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
                    {/* UPW_003 새 비밀번호 설정 */}
                    <FormGroup label="새 비밀번호" control={<FormControl type="text" placeholder="새 비밀번호를 입력해 주세요." />} />
                    <FormGroup label="새 비밀번호 확인" control={<FormControl type="text" placeholder="새 비밀번호를 확인해 주세요." />} />
                    <InfoList type="slash">
                        <InfoItem>비밀번호는 8~30자의 영문 대/소문자, 특수문자, 숫자 중 1개 이상을 필수로 포함해야 합니다.</InfoItem>
                        <InfoItem>
                            아이디, 핸드폰번호, 이메일주소 등 개인정보와 관련된 숫자, 3개 이상 연속되거나 반복된 숫자 및 문자는 불가합니다.
                        </InfoItem>
                    </InfoList>
                </FlexBox>
                <BottomActionGroup flexible>
                    <BottomActionButton>인증번호 전송</BottomActionButton>
                </BottomActionGroup>
            </AuthInner>
        </>
    );
}
