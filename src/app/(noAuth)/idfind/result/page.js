/*
    ID   :   UID_003
    NAME :   아이디 찾기 > 인증번호 입력 > 아이디 찾기 결과
    DATE :   2025. 07. 03
*/

import { BottomActionButton } from '@/app/components/Button/BottomActionGroup';
import { Text } from '@/app/components/Typography/Typography';
import ResultPageLayout from '@/app/layouts/ResultPageLayout/ResultPageLayout';

export default function page() {
    return (
        <ResultPageLayout
            pageTitle="아이디 찾기"
            subTitle="인증한 휴대폰 번호로 가입한 아이디입니다."
            actions={
                <>
                    <BottomActionButton variant="secondary">비밀번호 찾기</BottomActionButton>
                    <BottomActionButton>로그인하기</BottomActionButton>
                </>
            }
        >
            <Text align="center" size={4}>
                ho****88
            </Text>
        </ResultPageLayout>
    );
}
