import Link from 'next/link';
import { Text } from '@/app/components/Typography/Typography';

export default function AuthAlreadyLink() {
    return (
        <Text weight="medium" color="txt-dark-sec">
            이미 회원이신가요?&nbsp;
            <Text variant="span">
                <Link href="/login">로그인</Link>
            </Text>
        </Text>
    );
}
