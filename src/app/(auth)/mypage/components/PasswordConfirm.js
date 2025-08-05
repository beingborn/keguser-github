import { Button } from '@/app/components/Button/Button';
import { FormGroup, FormControl } from '@/app/components/Form/Form';

export default function PasswordConfirm() {
    return (
        <>
            <FormGroup
                variant="info"
                label="회원정보 보호를 위해 비밀번호를 입력해주세요"
                control={<FormControl size="sm" full={false} placeholder="비밀번호 입력" type="text" />}
                actions={<Button size="sm">확인</Button>}
            />
        </>
    );
}
