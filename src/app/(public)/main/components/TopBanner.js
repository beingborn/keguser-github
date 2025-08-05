import Image from 'next/image';
import Link from 'next/link';
import main from '@/app/(public)/main/main.module.css';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexInner from '@/app/components/FlexBox/FlexInner';

export default function TopBanner() {
    return (
        <div className={main.TopBanner}>
            <Link href="#">
                <FlexInner justify="center" className={main.TopBannerInner}>
                    <Image src="/images/main/top_banner.png" alt="블러 서비스 오픈 기념 시그니처 강의 최대 30% 할인" fill />
                </FlexInner>
            </Link>
        </div>
    );
}
