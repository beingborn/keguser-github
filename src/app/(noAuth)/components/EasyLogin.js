import Link from 'next/link';
import { IcoGoogle, IcoNaver, IcoKakao, IcoApple } from '@/app/assets/icons';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import { Text } from '@/app/components/Typography/Typography';

export function EasyLogin() {
    return (
        <FlexBox direction="col" align="center" gap="1.6">
            <Text color="txt-dark-sec">간편 로그인</Text>
            <FlexBox align="center" gap="2">
                <Link href="#">
                    <IcoNaver />
                </Link>
                <Link href="#">
                    <IcoGoogle />
                </Link>
                <Link href="#">
                    <IcoKakao />
                </Link>
                <Link href="#">
                    <IcoApple />
                </Link>
            </FlexBox>
        </FlexBox>
    );
}
