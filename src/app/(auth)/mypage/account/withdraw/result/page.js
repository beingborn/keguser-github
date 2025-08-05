/*
    ID   :   MWR_002
    NAME :   나의 회원정보 - 회원탈퇴 - 탈퇴완료
    DATE :   2025. 07. 03
*/

import { BottomActionButton } from '@/app/components/Button/BottomActionGroup';
import ResultPageLayout from '@/app/layouts/ResultPageLayout/ResultPageLayout';

export default function page() {
    return (
        <ResultPageLayout
            pageTitle="블러의 회원 탈퇴가 완료되었습니다."
            desc={`그동안 블러 서비스를 사랑해주셔서 감사합니다.\n언제든지 강의를 원하시면 블러를 찾아주세요.`}
            actions={<BottomActionButton>메인으로</BottomActionButton>}
        ></ResultPageLayout>
    );
}
