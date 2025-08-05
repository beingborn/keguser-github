import Image from 'next/image';
import Link from 'next/link';
import { SwiperSlide } from 'swiper/react';
import { MainSectionWrapper } from '@/app/(public)/main/components';
import main from '@/app/(public)/main/main.module.css';
import FlexBox from '@/app/components/FlexBox/FlexBox';
import FlexInner from '@/app/components/FlexBox/FlexInner';
import { ImageBox } from '@/app/components/Image/Image';
import { DesktopOnly, MobileOnly } from '@/app/components/Responsive/Responsive';
import PaginationSwiper from '@/app/components/Swiper/PaginationSwiper';

function BannerSwiper() {
    <PaginationSwiper>
        {Array.from({ length: 3 }).map((_, idx) => {
            return (
                <SwiperSlide key={idx}>
                    <Link href="#">
                        <ImageBox className={main.BannerSwiperImg}>
                            <div className={main.BannerSwiperImgCaption}>
                                <span className={main.BannerSwiperSubTitle}>오직 블러에서만 제공되는 할인 특가</span>
                                <h3 className={main.BannerSwiperTitle}>
                                    지금부터 시작되는
                                    <MobileOnly>
                                        <br />
                                    </MobileOnly>
                                    우주급 커리큘럼 슈퍼할인!
                                </h3>
                            </div>
                            <DesktopOnly>
                                <Image src={`/images/main/banner_swiper_0${idx + 1}.jpg`} alt="배너" fill />
                            </DesktopOnly>
                            <MobileOnly>
                                <Image src={`/images/main/banner_swiper_0${idx + 1}_mo.jpg`} alt="모바일배너" fill />
                            </MobileOnly>
                        </ImageBox>
                    </Link>
                </SwiperSlide>
            );
        })}
    </PaginationSwiper>;
}

export default function EventBannerSection() {
    return (
        <MainSectionWrapper>
            <FlexInner>
                <BannerSwiper />
            </FlexInner>
        </MainSectionWrapper>
    );
}
