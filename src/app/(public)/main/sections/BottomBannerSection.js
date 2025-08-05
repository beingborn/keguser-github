import Image from 'next/image';
import Link from 'next/link';
import { MainSectionWrapper } from '@/app/(public)/main/components';
import main from '@/app/(public)/main/main.module.css';
import { IcoArrowRight } from '@/app/assets/icons';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexInner from '@/app/components/FlexBox/FlexInner';

function BottomBanner() {
    return (
        <div className={main.BottomBanner}>
            <div className={main.BottomBannerInner}>
                <div className={main.BottomBannerImgCaption}>
                    <h3 className={main.BottomBannerTitle}>
                        수강생들의 생생한 후기를
                        <br /> 블러에서 들어보세요!
                    </h3>
                    <Link href="#" className={main.BottomBannerLink}>
                        블러 취업 후기 듣기
                        <IcoArrowRight size="20" />
                    </Link>
                </div>
                <Image className={main.BottomBannerImg} src="/images/main/review_banner.png" width="400" height="240" alt="후기 이미지" />
            </div>
        </div>
    );
}

export default function BottomBannerSection() {
    return (
        <MainSectionWrapper>
            <FlexInner>
                <BottomBanner />
            </FlexInner>
        </MainSectionWrapper>
    );
}
