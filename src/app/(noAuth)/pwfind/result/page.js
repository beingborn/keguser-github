import { BottomActionButton } from '@/app/components/Button/BottomActionGroup';
import ResultPageLayout from '@/app/layouts/ResultPageLayout/ResultPageLayout';

export default function page() {
    return (
        <ResultPageLayout
            pageTitle="비밀번호 찾기"
            subTitle="비밀번호 찾기가 완료되었습니다."
            actions={<BottomActionButton>메인 화면으로</BottomActionButton>}
        ></ResultPageLayout>
    );
}
